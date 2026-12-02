#!/usr/bin/env node
/**
 * Maakt een statische momentopname van de publieke site in `plesk-site/`.
 *
 * Waarom: op een LiteSpeed-webhost zonder Node kan de Next-app niet draaien.
 * Deze map wel: zet in Plesk het document root op `plesk-site` en de site is
 * zichtbaar zonder bouwen, npm of Passenger. Wat het niet kan: formulieren
 * versturen en het beheerpaneel. Daarom zet dit script een eerlijke melding
 * boven het formulier en een noindex-robots.txt.
 *
 * Gebruik (met de site draaiend op localhost):
 *   npm run dev -- -p 3000        # of ./scripts/serve.sh
 *   npm run snapshot
 *
 * Opnieuw maken na een inhoudswijziging: zelfde commando, dan committen.
 */
const fs = require("node:fs");
const path = require("node:path");

const BASE = (process.env.SNAPSHOT_BASE || "http://localhost:3000").replace(/\/$/, "");
const OUT = path.resolve("plesk-site");

const assetDirs = ["/images", "/uploads"];

const rel = (url) => url.replace(BASE, "");
const fileFor = (urlPath) => {
  const clean = urlPath.split("?")[0].split("#")[0];
  if (clean.endsWith("/")) return path.join(OUT, clean, "index.html");
  if (/\.[a-z0-9]+$/i.test(clean)) return path.join(OUT, clean);
  return path.join(OUT, clean, "index.html");
};

const write = (file, data) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, data);
};

/**
 * Haalt de client-runtime van Next uit de pagina's.
 *
 * Waarom: zonder server is er geen RSC-stream. De browser krijgt wel de
 * inline payload en de chunk-scripts, en die verwachten een stromende
 * verbinding; als die er niet is stopt React met "Connection closed" (#412) en
 * zet Next zijn foutscherm over de pagina. Dan is de site onzichtbaar, terwijl
 * de HTML en CSS er wel staan. Alle tekst, beelden en opmaak zijn al
 * server-gerenderd, dus die runtime voegt hier niets toe: `snapshot-notice.js`
 * regelt de volledige pagina-ladingen, de keuzemenu's zijn <details> en de
 * formulierwaarschuwing zit daar ook in. Daarom gaat de runtime eruit.
 */
const stripRuntime = (html) =>
  html
    .replace(/<script src="\/_next\/static\/chunks\/[^"]+"[^>]*><\/script>/g, "")
    .replace(/<script id="_R_">[\s\S]*?<\/script>/g, "")
    .replace(/<script>(?:(?!<\/script>)[\s\S])*__next_f[\s\S]*?<\/script>/g, "")
    .replace(/<link rel="preload" as="script"[^>]*>/g, "");

/**
 * Zet next/image-URL's om naar het originele bestand: statisch is er geen
 * optimizer. Dit moet over de hele pagina, niet alleen over `src`: de
 * RSC-payload en de preload-links bevatten dezelfde URL's, en na hydratie
 * zou React het beeld alsnog via de optimizer opvragen.
 */
const unwrapImages = (html) =>
  html.replace(/\/_next\/image\?url=([^&"'\s,]+)(?:&(?:amp;)?[a-z]+=[^"'\s,]*)*/g, (match, encoded) => {
    try {
      return decodeURIComponent(encoded);
    } catch {
      return match;
    }
  });

// Het reparatiescript voor de momentopname staat in
// `deploy/plesk/snapshot-notice.js` en wordt hieronder meegekopieerd.

async function main() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });

  console.log(`Momentopname van ${BASE} → ${path.relative(process.cwd(), OUT)}`);

  const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => rel(m[1].trim()));
  if (urls.length === 0) throw new Error("Geen URL's in de sitemap; draait de site wel?");
  console.log(`  ${urls.length} pagina's uit de sitemap`);

  let saved = 0;
  for (const urlPath of urls) {
    const response = await fetch(BASE + urlPath);
    if (!response.ok) {
      console.warn(`  ! ${urlPath} → ${response.status}, overgeslagen`);
      continue;
    }
    let html = await response.text();
    html = unwrapImages(html);
    html = stripRuntime(html);
    html = html.replace("</body>", `<script src="/snapshot-notice.js" defer></script></body>`);
    write(fileFor(urlPath), html);
    saved += 1;
  }
  console.log(`  ${saved} pagina's geschreven`);

  // De builds en afbeeldingen komen van schijf: sneller en volledig.
  const copies = [
    [".next/static", path.join(OUT, "_next", "static")],
    ...assetDirs.map((dir) => [path.join("public", dir), path.join(OUT, dir)]),
  ];
  for (const [from, to] of copies) {
    if (!fs.existsSync(from)) {
      console.warn(`  ! ${from} bestaat niet, overgeslagen`);
      continue;
    }
    fs.cpSync(from, to, { recursive: true });
  }

  fs.copyFileSync("deploy/plesk/snapshot-notice.js", path.join(OUT, "snapshot-notice.js"));
  write(
    path.join(OUT, "index.html"),
    `<!doctype html><meta charset="utf-8"><title>Perfecthous</title>
<meta name="robots" content="noindex"><script>location.replace("/nl");</script>
<noscript><a href="/nl">Naar de site</a></noscript>`,
  );
  // Een voorbeeldversie hoort niet in Google; haal deze regel weg als dit de
  // echte site wordt.
  write(path.join(OUT, "robots.txt"), "User-agent: *\nDisallow: /\n");
  // Deze regels horen bij de map: types (anders weigert de browser de JS),
  // caching en een nette 404. De repo-root heeft zijn eigen .htaccess die
  // hiernaartoe stuurt; die twee horen bij elkaar.
  // Zelfde bestand als in de repo-root: types, caching en een nette 404.
  fs.copyFileSync("deploy/plesk/plesk-site.htaccess", path.join(OUT, ".htaccess"));

  const bytes = (dir) => {
    let total = 0;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      total += entry.isDirectory() ? bytes(full) : fs.statSync(full).size;
    }
    return total;
  };
  console.log(`  klaar: ${(bytes(OUT) / 1024 / 1024).toFixed(1)} MB`);
  console.log("  Document root in Plesk hiernaar zetten: " + path.join(process.cwd(), "plesk-site"));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

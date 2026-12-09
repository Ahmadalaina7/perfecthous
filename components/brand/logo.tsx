import { Fragment } from "react";
import { cn } from "@/lib/utils";

/** Diensten per regel in de tagline. Zes diensten worden zo twee vaste regels. */
const SERVICES_PER_ROW = 3;

function rowsOf<T>(items: T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let index = 0; index < items.length; index += size) {
    rows.push(items.slice(index, index + size));
  }
  return rows;
}

/**
 * Beeldmerk: een messing hairline in de vorm van een huis, met de initialen
 * "PH" in de display-serif van de site (Playfair Display, dezelfde letter als
 * de koppen).
 *
 * Waarom zo sober: dit is een bouwbedrijf met een rustige, redactionele site.
 * Een getekend huis van gereedschap leest op 40 px als een app-icoon; een
 * kader met initialen leest als een merk. Het huis zit in de vorm van het
 * kader, niet in een plaatje erin.
 *
 * Ontwerpregels die hieronder vastliggen:
 *
 * - Eén hairline van 8 eenheden (≈ 1,7 px op 42 px, 1,2 px op 30 px) in
 *   `--color-brass`. Geen verloop en geen tweede kleur: messing is op deze site
 *   een accent. Dunner dan dit verdwijnt de lijn op 30 px in het papier.
 * - De letters staan in `currentColor`, dus ze volgen het vlak: inkt op papier,
 *   papier op donker. Daarom hoeft het merk geen eigen kleur te weten.
 * - De letters zijn Latijns en houden Playfair, ook op /ar: `--font-playfair`
 *   in plaats van `--font-display`, want die laatste wijst daar naar een
 *   Arabische stack.
 * - Het kader is 200 × 174, net als het oude merk, zodat de headerhoogte en de
 *   verhoudingen op alle plekken gelijk blijven.
 */
export function LogoMark({
  className,
  size = 40,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={(size * 174) / 200}
      viewBox="0 0 200 174"
      fill="none"
      aria-hidden
      focusable="false"
      className={cn("shrink-0", className)}
    >
      <path
        d="M22 86 L100 26 L178 86 L178 158 L22 158 Z"
        stroke="var(--color-brass)"
        strokeWidth={8}
        strokeLinejoin="miter"
      />
      <text
        x="100"
        y="126"
        textAnchor="middle"
        fill="currentColor"
        style={{
          fontFamily: "var(--font-playfair), 'Playfair Display', Georgia, serif",
          fontSize: 80,
          fontWeight: 500,
          letterSpacing: 2,
        }}
      >
        PH
      </text>
    </svg>
  );
}

/**
 * Volledig logo: beeldmerk + woordmerk in de display-serif, in de huisstijl van
 * de site. Het woordmerk is vlakke inkt (of papier op donker): messing blijft
 * een accent, geen letters.
 *
 * Daaronder staat per taal de tagline met de zes diensten uit
 * `lib/i18n/dict/common.ts` (`logoTagline`), in kleine messing-kapitalen met de
 * tracking van de eyebrow en een messing streep tussen de delen.
 *
 * De tagline staat onder de hele lockup en niet in de tekstkolom: zes diensten
 * passen nooit onder het woordmerk. Zo kan hij op 320 px over de volle
 * footerbreedte in twee regels doorlopen en blijft hij leesbaar.
 *
 * Het woordmerk is echte tekst (geen pad), dus het blijft scherp, staat in de
 * toegankelijke naam en kan per taal verschillen.
 */
export function Logo({
  tone = "ink",
  className,
  markSize = 40,
  showTagline = true,
  tagline = "Schilderwerk | Stucwerk | Tegelwerk | Gibswerk | Elektrisch werk | Reparatie",
}: {
  tone?: "ink" | "paper";
  className?: string;
  markSize?: number;
  showTagline?: boolean;
  /** Regel onder het woordmerk; volgt de taal van de pagina. */
  tagline?: string;
}) {
  const parts = tagline
    .split("|")
    .map((part) => part.trim())
    .filter(Boolean);
  const rows = rowsOf(parts, SERVICES_PER_ROW);

  return (
    <span className={cn("flex flex-col", className)}>
      <span className="flex items-center gap-3">
        <LogoMark
          size={markSize}
          className={tone === "paper" ? "text-paper" : "text-ink"}
        />
        <span className={cn("font-brand", tone === "paper" ? "text-paper" : "text-ink")}>
          Perfect House
        </span>
      </span>
      {showTagline && (
        <span
          className={cn(
            "mt-2.5 flex flex-col gap-y-1 font-sans text-[0.5rem] font-medium tracking-[0.18em] uppercase",
            tone === "paper" ? "text-brass-soft" : "text-brass-ink",
          )}
        >
          {rows.map((row) => (
            <span key={row.join()} className="flex flex-wrap items-center gap-x-1.5">
              {row.map((part, index) => (
                <Fragment key={part}>
                  {index > 0 && (
                    <span aria-hidden className="text-brass" style={{ opacity: 0.55 }}>
                      |
                    </span>
                  )}
                  <span className="whitespace-nowrap">
                    {part}
                    <span className="sr-only">, </span>
                  </span>
                </Fragment>
              ))}
            </span>
          ))}
        </span>
      )}
    </span>
  );
}

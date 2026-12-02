# Live zetten op Plesk

> **Staat er `Server: LiteSpeed` in de antwoordkop?** Dan kan de Node-app daar niet
> starten (Passenger werkt alleen onder nginx/Apache) en hoef je niets van dit
> blok te doen: een `git pull` is genoeg, want de `.htaccess` in de repo stuurt
> alles naar `plesk-site/`. Zie sectie 0.
>
> **Je ziet de Plesk-standaardpagina ("This is a default webpage generated for … by Plesk")?**
> Dan serveert nginx nog de standaard `index.html` uit de document root en niet de
> Node-app. In volgorde:
>
> 1. **Document root** van het (sub)domein op de `public`-map van de app zetten, en de
>    oude `index.html` in de oude document root verwijderen of hernoemen. Een bestaand
>    `index.html` wint altijd van de proxy naar Node.
> 2. **Node.js-app** aanmaken op precies dat (sub)domein: application root = de map met
>    `server.js`, startup file = `server.js`, mode = production.
> 3. **`git pull`** als de clone ouder is dan de commit met `server.js`.
> 4. **Bouwen** op de server: `npm ci && npx prisma db push && npm run db:seed && npm run build`.
> 5. **Env-variabelen** in Plesk zetten (sectie 3 hieronder) en *Restart App*.
>
> Twijfel je waar het misgaat? Draai in de application root:
> `bash scripts/plesk-diag.sh` — dat noemt precies wat er ontbreekt.


Deze site is een Next.js-app met een PostgreSQL-database. Op Plesk draait hij als
Node.js-applicatie (Phusion Passenger), met `server.js` als startbestand. Alles
wat hieronder staat is eenmalig; daarna is een update drie commando's.

## 0. Draait je server op LiteSpeed? Gebruik de statische versie

Staat er in de antwoordkop `Server: LiteSpeed`, dan kan de Node-app daar niet
starten: Plesk start Node via Phusion Passenger, en dat werkt alleen onder
nginx/Apache. Geen codefout, geen instelling die je zelf kunt omzetten.

Daarvoor staat er een kant-en-klare statische kopie in de repo: `plesk-site/`.
Die map bevat 93 pagina's met alle CSS en afbeeldingen, en heeft geen Node,
npm of database nodig.

**Je hoeft niets in te stellen.** De `.htaccess` in de hoofdmap van de repo
stuurt elke aanvraag door naar `plesk-site/`. Een `git pull` is genoeg, ook als
de document root van het (sub)domein de repo zelf is:

- paginapaden zonder extensie → de `index.html` van die map:
  `/nl` → `plesk-site/nl/index.html`, `/nl/diensten` → `plesk-site/nl/diensten/index.html`
- bestandspaden met extensie → hetzelfde bestand in `plesk-site/`
  (`/_next/static/…`, `/images/…`, `/robots.txt`)
- wat daar niet bestaat → de startpagina, dus nooit meer de Plesk-standaardpagina
- en omdat niets buiten `plesk-site/` geserveerd wordt, is `/server.js` niet
  meer te downloaden

De `.htaccess` gebruikt bewust géén `RewriteCond %{DOCUMENT_ROOT}/… -f`-test:
op LiteSpeed/Plesk levert die niets op, en dan valt élke aanvraag terug op de
startpagina (een kale pagina zonder CSS, JS en foto's). Dat is precies wat er
bij de eerste poging misging.

Geen Node.js-app nodig; laat die uit staan of verwijder hem. Zet je het document
root wél op `…/perfecthous/plesk-site`, dan doet de hoofdmap-`.htaccess` niets en
werkt het ook.

Werkt de hosting met nginx in plaats van Apache/LiteSpeed, dan wordt een
`.htaccess` niet gelezen; zet in dat geval het document root op
`…/perfecthous/plesk-site`.

**Wat deze versie niet kan** — en dat zegt de site ook eerlijk:

- **formulieren versturen niets**; er is geen server. Bezoekers krijgen een
  melding met het telefoonnummer en WhatsApp;
- **`/admin` werkt niet**; beheer hoort bij de Node-versie;
- **inhoud staat vast** op het moment van de momentopname;
- **de client-runtime van Next laadt niet.** Zonder server is er geen
  RSC-stream; React stopt dan met "Connection closed" en Next zet zijn
  foutscherm over de pagina. Daarom haalt `stripRuntime` in
  `scripts/make-static-snapshot.cjs` die runtime uit de pagina's. Het mobiele
  menu en de formuliermelding komen uit `deploy/plesk/snapshot-notice.js`, de
  keuzemenu's zijn `<details>`. Wat React-animatie was (cookiebanner,
  scroll-effecten) vervalt; de inhoud staat er volledig en is zonder JS te
  lezen.

Daarom staat er een `robots.txt` met `Disallow: /` in, zodat de voorbeeldversie
niet in Google komt. Wordt dit de echte site, haal die regel dan weg.

**Opnieuw maken** na een inhoudswijziging (met de site draaiend op poort 3000):

```bash
npm run snapshot      # schrijft plesk-site/ opnieuw
```

Daarna committen en pushen; in Plesk is een `git pull` genoeg.
Zet het document root pas op `plesk-site` als je die map ook echt wilt tonen:
de rest van de repo hoort niet in de webroot (zie de waarschuwing in sectie 1).

## 1. Voorbereiden in Plesk

1. **Node.js-extensie** installeren (Plesk → Extensions → Node.js).
2. **Node-versie** op 20 of 22 zetten (Plesk → Node.js → *Node.js version*).
   Lager dan 20.9 werkt niet.
3. **Database** aanmaken: Plesk → Databases → *Add Database*, type PostgreSQL.
   Gebruik een eigen wachtwoord, niet `perfecthous`. Controleer daarna de encoding:
   ```sql
   SHOW server_encoding;   -- moet UTF8 zijn, anders faalt de Arabische tekst
   ```
4. **Document root** van het domein op `perfecthous/public` zetten
   (Plesk → Hosting Settings). De rest van de app staat bewust buiten de webroot.
5. **SSL** aanzetten met Let's Encrypt en *Secure all redirects* aan.

## 2. Code plaatsen

```bash
cd /var/www/vhosts/<domein>/
git clone https://github.com/Ahmadalaina7/perfecthous.git
cd perfecthous
```

Zonder git-toegang op de server: upload de ZIP van de repo en pak hem daar uit.

**Gebruik je Plesk's Git-integratie?** Die kopieert alleen bestanden, hij bouwt
niets. Zet onder *Additional deployment actions* één regel:

```
npm ci --include=dev && npm run build:plesk:code
```

Bij de allereerste deploy gebruik je daar `build:plesk` in plaats van
`build:plesk:code`, zodat de database gevuld wordt. Zonder die regel staat er na
een deploy een lege `.next` en start de app niet.

## 3. Node.js-app instellen

Plesk → Websites & Domains → **Node.js**:

| Veld | Waarde |
|---|---|
| Application root | `perfecthous` |
| Application startup file | `server.js` |
| Application mode | `production` |
| Document root | `perfecthous/public` |

Daarna onder **Custom environment variables** (niet in een `.env`-bestand in de
webroot):

```
NODE_ENV=production
AUTH_URL=https://www.perfecthous.nl
NEXT_PUBLIC_SITE_URL=https://www.perfecthous.nl
DATABASE_URL=postgresql://perfecthous:EIGEN-WACHTWOORD@localhost:5432/perfecthous
AUTH_SECRET=<openssl rand -base64 32>
ADMIN_EMAIL=beheer@perfecthous.nl
ADMIN_PASSWORD=<eigen lang wachtwoord>
RESEND_API_KEY=<sleutel>            # optioneel; zonder dit gaan mails naar de console
MAIL_FROM=Perfecthous <perfecthous936e@gmail.com>
MAIL_TO=perfecthous936e@gmail.com
NEXT_PUBLIC_COMPANY_PHONE=+31624604665
NEXT_PUBLIC_COMPANY_PHONE_DISPLAY=06 24604665
NEXT_PUBLIC_COMPANY_EMAIL=perfecthous936e@gmail.com
NEXT_PUBLIC_WHATSAPP=31624604665
NEXT_PUBLIC_WHATSAPP=31616298837
NEXT_PUBLIC_ADDRESS_STREET=Schuitvaartgracht 85
NEXT_PUBLIC_ADDRESS_CITY=Vlissingen
NEXT_PUBLIC_ADDRESS_ZIP=4382 GJ
NEXT_PUBLIC_KVK=<echt KvK-nummer>
NEXT_PUBLIC_VAT=<echt btw-nummer>
NEXT_PUBLIC_YEARS=<aantal jaar ervaring>
```

`NEXT_PUBLIC_*` wordt bij de **build** in de JS gebakken: zet ze goed vóór je
bouwt, anders staat er een oud telefoonnummer of `[KvK-nummer]` in de HTML.

## 4. Bouwen en de database vullen

Via Plesk → Node.js → **Run script**, of met SSH in de application root:

```bash
npm ci --include=dev   # dev-dependencies zijn nodig om te bouwen (prisma, tailwind, tsx)
npm run build:plesk    # prisma generate → db push → seed → next build
```

`build:plesk` doet de vier stappen in de juiste volgorde: `prisma generate`,
`npx prisma db push` (tabellen aanmaken), `npm run db:seed` en `next build`.
Let op `--include=dev`: Plesk zet `NODE_ENV=production` en `npm ci` slaat dan
juist de dev-dependencies over — dan ontbreken de Prisma-CLI en Tailwind en
mislukt de build.

**De seed hoort bij de eerste deploy.** Daarna overschrijft hij wat je in het
beheerpaneel hebt aangepast en verwijdert hij projecten die niet in
`prisma/seed-content.ts` staan. Voor elke volgende deploy gebruik je daarom:

```bash
npm run build:plesk:code   # zelfde stappen, maar zonder de seed
```

De seed weigert in productie een beheerder met het standaardwachtwoord aan te
maken; zet dus eerst `ADMIN_PASSWORD`.

Daarna **Restart App** in Plesk. De app luistert op de `PORT` die Plesk meegeeft.

## 5. Schrijfrechten voor uploads

Foto's uit het beheerpaneel komen in `public/uploads`. Die map moet de
applicatiegebruiker kunnen schrijven en de bestanden moeten na een deploy
blijven staan:

```bash
mkdir -p public/uploads
chown -R <plesk-user>:psacln public/uploads
chmod 775 public/uploads
```

Neem `public/uploads` mee in de back-up (Plesk → Backup Manager → *Files and
databases*). Bij een herinstallatie vanaf git verdwijnen geüploade foto's,
want ze staan niet in de repo.

## 6. Controleren na livegang

```bash
curl -sI https://www.perfecthous.nl/nl | grep -iE "content-security|strict-transport|x-frame|x-content|referrer|permissions"
```

Verwacht: `Content-Security-Policy`, `Strict-Transport-Security`,
`X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`,
`Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`.
Geen `X-Powered-By`.

Loop daarna met de hand na:

- [ ] `/nl`, `/en`, `/ar` geven 200 en `/ar` heeft `dir="rtl"`.
- [ ] `/` stuurt door naar de juiste taal en `http://` naar `https://`.
- [ ] Inloggen op `/admin` met het nieuwe wachtwoord werkt; een fout wachtwoord
      geeft dezelfde melding en na tien pogingen een blok van een kwartier.
- [ ] Offerteformulier verstuurt en de mail komt aan (of staat in het log).
- [ ] Een foto uploaden in het beheer en hem terugzien op de site.
- [ ] `/robots.txt` en `/sitemap.xml` verwijzen naar het echte domein.
- [ ] In de browserconsole geen CSP-fouten.

## 7. Updaten

```bash
cd /var/www/vhosts/<domein>/perfecthous
git pull
npm ci --include=dev   # alleen als package.json of package-lock.json wijzigde
npm run build:plesk:code
```

Daarna **Restart App**. De omgevingvariabelen blijven staan. `build:plesk:code`
doet `prisma generate`, `db push` en `next build`, zonder de seed — die zou je
inhoud uit het beheerpaneel overschrijven.

## 8. Als het niet werkt

| Symptoom | Oorzaak | Oplossing |
|---|---|---|
| Plesk-standaardpagina | document root wijst naar de oude map, of daar staat nog een `index.html` | document root op `…/perfecthous/public`; oude `index.html` verwijderen |
| 403 Forbidden | document root buiten de vhost, of geen rechten | document root binnen de vhost houden, rechten `755` op mappen |
| 502 Bad Gateway | Node-app gestart maar gecrasht | Plesk → Node.js → logbestand; meestal `DATABASE_URL` of een ontbrekende build |
| 500 bij het starten | `.next` ontbreekt of is van een andere Node-versie | `npm ci && npm run build` opnieuw, daarna *Restart App* |
| Site laadt, maar zonder opmaak | `/_next/static` wordt niet door de app geserveerd | docroot moet `public` zijn en de app moet draaien; nginx mag `/_next` niet blokkeren |
| verkeerd telefoonnummer of `[KvK-nummer]` in de HTML | `NEXT_PUBLIC_*` pas na de build gezet | env goed zetten en opnieuw `npm run build` |
| inloggen lukt niet | `AUTH_URL` wijkt af van het echte adres, of `AUTH_SECRET` ontbreekt | `AUTH_URL=https://…` exact gelijk aan het domein; daarna herstarten |

Draai `bash scripts/plesk-diag.sh` in de application root voor een controle van Node,
bestanden, env, database en of de app antwoordt.

## 9. Beveiligingschecklist

- [ ] `AUTH_SECRET` is een nieuwe random waarde, niet die uit de voorbeeldbestanden.
- [ ] `ADMIN_PASSWORD` is vervangen en het standaardwachtwoord uit de repo werkt niet.
- [ ] Databasewachtwoord is niet `perfecthous`.
- [ ] SSL aan, *Secure all redirects* aan; HSTS komt automatisch mee zodra de
      site over https draait.
- [ ] `.env` staat niet in de webroot en niet in git (`.gitignore` regelt dat).
- [ ] `public/uploads` is niet uitvoerbaar gemaakt (Plesk serveert alleen statisch).
- [ ] Back-up van database én `public/uploads` staat aan.

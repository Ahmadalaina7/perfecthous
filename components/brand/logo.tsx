import { cn } from "@/lib/utils";

/**
 * Beeldmerk: het logo van het visitekaartje, vlak overgetekend.
 *
 * Het origineel is een 3D-mockup met chroomglans; hier is alles één inktkleur met
 * azuur voor de ramen en de zwaai, zodat het op papier én op donker werkt. De
 * verhoudingen komen van het kaartje: een breed, laag huis waar de werktuigen
 * buitenuit steken.
 *
 * - Dak: band van 10 met een scherpe nok, einden loodrecht afgesneden en een
 *   stuk over de muur heen.
 * - Muren: 7 dik, van onder het dak tot op de moersleutel.
 * - Ramen: 2 × 2 azuren vierkanten van 17 met 3 ertussen (het enige kleurblok in
 *   de gevel).
 * - Verfroller linksboven: cilinder van 58 × 22, 45° omhoog gekanteld, met een
 *   beugel naar het handvat. Dat handvat eindigt in een ronde knop met een gat —
 *   op het kaartje het ophanggat van de roller.
 * - Troffel rechts: een steel met een gat in de puntige greep, en een
 *   ruitvormig blad van 42 × 60 dat naar beneden wijst en binnen de muren blijft.
 * - Moersleutel onderaan: twee rails met een smalle groef ertussen, links een
 *   dichte kop met een gat, rechts een open ring met het gat naar rechts.
 * - Zwaai: de azuren streek onder het huis, van links naar rechts smaller
 *   uitlopend, zoals op het visitekaartje.
 *
 * De viewBox is 210 × 176; de maten hieronder zijn de maten van de vorm zelf.
 */
export function LogoMark({
  className,
  tone = "ink",
  size = 40,
}: {
  className?: string;
  tone?: "ink" | "paper";
  size?: number;
}) {
  const ink = tone === "paper" ? "var(--color-paper)" : "var(--color-ink)";
  return (
    <svg
      width={size}
      height={(size * 176) / 210}
      viewBox="0 0 210 176"
      fill="none"
      aria-hidden
      focusable="false"
      className={cn("shrink-0", className)}
    >
      {/* dak en muren */}
      <g stroke={ink} strokeLinejoin="miter" strokeLinecap="butt" fill="none">
        <path d="M12 88 L104 20 L196 88" strokeWidth={10} />
        <path d="M38 74 V148" strokeWidth={7} />
        <path d="M168 76 V132" strokeWidth={7} />
      </g>

      {/* troffel: greep met ophanggat, steel over het dak, blad als ruit */}
      <path
        d="M148 22 L163 46"
        stroke={ink}
        strokeWidth={12}
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="151" cy="25" r="4.2" stroke={ink} strokeWidth={3.2} fill="none" />
      <path
        d="M161 47 L147 70"
        stroke={ink}
        strokeWidth={6.5}
        strokeLinecap="round"
        fill="none"
      />
      <path d="M146 66 L171 88 L151 126 L129 93 Z" fill={ink} />

      {/* moersleutel: rails met groef, kophuis links, open ring rechts */}
      <g fill={ink}>
        <rect x="58" y="136" width="102" height="8" />
        <rect x="58" y="145" width="102" height="8" />
      </g>
      <path
        fillRule="evenodd"
        fill={ink}
        d="M45 131 H58 a5 5 0 0 1 5 5 V151 a5 5 0 0 1-5 5 H45 a5 5 0 0 1-5-5 V136 a5 5 0 0 1 5-5 Z M50 133.6 a3.4 3.4 0 1 0 0 6.8 a3.4 3.4 0 0 0 0-6.8 Z"
      />
      <path
        d="M180.6 152.6 A12.5 12.5 0 1 1 180.6 139.4"
        stroke={ink}
        strokeWidth={8.5}
        strokeLinecap="butt"
        fill="none"
      />

      {/* de azuren zwaai onder het huis */}
      <path
        fill="var(--color-azure)"
        d="M12 146 C50 168 122 171 182 150 L184 158 C122 176 48 172 10 152 Z"
      />

      {/* ramen */}
      <g fill="var(--color-azure)">
        <rect x="87" y="68" width="17" height="17" rx="2.5" />
        <rect x="107" y="68" width="17" height="17" rx="2.5" />
        <rect x="87" y="88" width="17" height="17" rx="2.5" />
        <rect x="107" y="88" width="17" height="17" rx="2.5" />
      </g>

      {/* verfroller met beugel en handvat, linksboven over het dak */}
      <rect
        x="5"
        y="18.5"
        width="58"
        height="22"
        rx="10.5"
        fill={ink}
        transform="rotate(-45 34 29.5)"
      />
      <path
        d="M47 42 L56 56"
        stroke={ink}
        strokeWidth={9}
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="62" cy="67" r="8.5" stroke={ink} strokeWidth={6} fill="none" />
    </svg>
  );
}

/**
 * Volledig logo: beeldmerk + woordmerk in kapitalen, zoals op het aangeleverde
 * logo. Het woordmerk is echte tekst (geen pad), dus het blijft scherp, staat in
 * de toegankelijke naam en kan per taal verschillen.
 */
export function Logo({
  tone = "ink",
  className,
  markSize = 38,
  showTagline = true,
  tagline = "Bouw & installatie",
}: {
  tone?: "ink" | "paper";
  className?: string;
  markSize?: number;
  showTagline?: boolean;
  /** Regel onder het woordmerk; volgt de taal van de pagina. */
  tagline?: string;
}) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark tone={tone} size={markSize} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-brand text-[0.75rem] font-semibold tracking-[0.02em] uppercase",
            tone === "paper" ? "text-paper" : "text-ink",
          )}
        >
          Perfect House
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-1.5 font-sans text-[0.6rem] font-medium tracking-[0.2em] uppercase",
              tone === "paper" ? "text-paper/55" : "text-muted",
            )}
          >
            {tagline}
          </span>
        )}
      </span>
    </span>
  );
}

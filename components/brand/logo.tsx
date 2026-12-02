import { cn } from "@/lib/utils";

/**
 * Beeldmerk: een huis dat uit gereedschap bestaat, overgetekend van het
 * aangeleverde logo.
 *
 * Opbouw, van achter naar voren:
 *
 * - Dak: één band van 12 dik die bij de nok in een scherpe punt samenkomt. De
 *   einden steken links en rechts over de muur heen; de buttdop snijdt ze loodrecht
 *   op de daklijn af, zodat ze schuin weglopen zoals op het origineel.
 * - Twee muurdelen van 9 dik, iets dunner dan het dak. Ze beginnen onder het dak
 *   en stoppen bij de moersleutel, zodat die de onderkant van het huis is.
 * - Ramen: 2 × 2 blauwe vierkanten van 15 met 4 ertussen, boven in de muur. Dit is
 *   het enige stuk kleur in het merk; de rest volgt `tone`, zodat het logo op papier
 *   én op donker werkt.
 * - De moersleutel onderaan: een schacht van 10 dik over vrijwel de volle breedte,
 *   links een dichte vierkante kop en rechts een open ring (C-vorm, gat naar
 *   rechts). Getekend als streek: een dichte kop wordt op 38 px een klodder, een
 *   open ring leest als steeksleutel.
 * - Verfroller linksboven: een afgeronde cilinder van 54 × 19, 42° omhoog gekanteld
 *   (de kop wijst naar rechtsboven, zoals op het origineel), met een korte beugel
 *   die in de dakvoet verdwijnt.
 * - Troffel rechts: steel van 8 dik met een ronde kop, en een ruitvormig blad van
 *   28 × 52 dat naar beneden wijst en binnen de muren blijft. De steel kruist het
 *   dak; hij valt daar samen met de band in plaats van er een keep in te snijden.
 *
 * Alles is vlak en waterpas getekend: het origineel is een 3D-mockup met
 * metaalglans en slagschaduw, en die glans verdwijnt toch op 38 px. De viewBox is
 * het kader van de tekening zelf (210 × 144), dus de maten hieronder zijn de
 * maten van de vorm.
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
      height={(size * 144) / 210}
      viewBox="0 0 210 144"
      fill="none"
      aria-hidden
      focusable="false"
      className={cn("shrink-0", className)}
    >
      {/* dak en muren */}
      <g stroke={ink} strokeLinejoin="miter" strokeLinecap="butt" fill="none">
        <path d="M22 94 L105 28 L188 94" strokeWidth={12} />
        <path d="M48 78 V124" strokeWidth={9} />
        <path d="M162 78 V126" strokeWidth={9} />
      </g>

      {/* troffel: steel over het dak, blad als ruit binnen de muren */}
      <path
        d="M172 36 L146 62"
        stroke={ink}
        strokeWidth={8}
        strokeLinecap="round"
        fill="none"
      />
      <path d="M142 64 L156 90 L142 116 L128 90 Z" fill={ink} />

      {/* moersleutel: vierkante kop links, open ring rechts */}
      <g fill={ink}>
        <rect x="30" y="116" width="22" height="20" rx="4" />
        <rect x="46" y="121" width="104" height="10" />
      </g>
      <path
        d="M175.26 131.5 A13 13 0 1 1 175.26 118.5"
        stroke={ink}
        strokeWidth={9}
        strokeLinecap="butt"
        fill="none"
      />

      {/* ramen: het enige kleuraccent */}
      <g fill="var(--color-azure)">
        <rect x="88" y="58" width="15" height="15" rx="2" />
        <rect x="107" y="58" width="15" height="15" rx="2" />
        <rect x="88" y="77" width="15" height="15" rx="2" />
        <rect x="107" y="77" width="15" height="15" rx="2" />
      </g>

      {/* verfroller met beugel, linksboven over het dak */}
      <rect
        x="20"
        y="30"
        width="54"
        height="19"
        rx="8.5"
        fill={ink}
        transform="rotate(-42 47 39.5)"
      />
      <path
        d="M50 42 L64 58"
        stroke={ink}
        strokeWidth={8}
        strokeLinecap="round"
        fill="none"
      />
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

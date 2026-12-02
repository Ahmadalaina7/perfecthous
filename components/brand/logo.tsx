import { cn } from "@/lib/utils";

/**
 * Beeldmerk: een huis dat uit gereedschap bestaat, overgetekend van het
 * aangeleverde logo.
 *
 * Opbouw, van achter naar voren:
 *
 * - Dak: één band van 12 dik die bij de nok in een scherpe punt samenkomt en
 *   links en rechts over de muur heen steekt (overstek). De einden zijn recht
 *   afgesneden met een buttdop: een schuine punt zoals op het origineel wordt op
 *   38 px een rafelige stip, een rechte snede blijft staan.
 * - Twee muurdelen van 9 dik, iets dunner dan het dak. Ze beginnen onder het
 *   dak en stoppen bij de moersleutel, zodat die de onderkant van het huis is.
 * - Ramen: 2 × 2 blauwe vierkanten met een kleine afronding, precies in het
 *   midden van de muur. Dit is het enige stuk kleur in het merk; de rest volgt
 *   `tone`, zodat het logo op papier én op donker werkt.
 * - De moersleutel onderaan: een lange schacht met twee korte tanden die naar
 *   rechts openen. Getekend als streek, niet als vlak — op klein formaat is een
 *   dichte kop een klodder, twee tanden lezen als een steeksleutel.
 * - Verfroller linksboven: een afgeronde cilinder van 46 × 18, 24° gekanteld,
 *   met een korte beugel naar de dakvoet. Hij steekt boven het dak uit, zoals
 *   op het origineel.
 * - Troffel rechts: steel van 7 dik met een ronde kop, en een bladvormige driehoek
 *   die naar beneden wijst. De punt blijft binnen de muren; steekt hij door de
 *   muur, dan leest de troffel als een punt van het dak.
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
        <path d="M26 100 L112 30 L196 92" strokeWidth={12} />
        <path d="M52 84 V128" strokeWidth={9} />
        <path d="M162 72 V120" strokeWidth={9} />
      </g>

      {/* moersleutel: schacht over de volle breedte, bek open naar rechts */}
      <g stroke={ink} strokeLinecap="round" fill="none">
        <path d="M44 126 H156" strokeWidth={8} />
        <path d="M156 121 L172 114" strokeWidth={7} />
        <path d="M156 131 L172 138" strokeWidth={7} />
      </g>

      {/* ramen: het enige kleuraccent */}
      <g fill="var(--color-azure)">
        <rect x="96" y="66" width="13" height="13" rx="2" />
        <rect x="112" y="66" width="13" height="13" rx="2" />
        <rect x="96" y="82" width="13" height="13" rx="2" />
        <rect x="112" y="82" width="13" height="13" rx="2" />
      </g>

      {/* verfroller met beugel, linksboven over het dak */}
      <rect
        x="14"
        y="13"
        width="46"
        height="18"
        rx="7"
        fill={ink}
        transform="rotate(24 37 22)"
      />
      <path
        d="M54 36 L73 58"
        stroke={ink}
        strokeWidth={7}
        strokeLinecap="round"
        fill="none"
      />

      {/* troffel, rechts over het dak */}
      <path
        d="M176 26 L153 62"
        stroke={ink}
        strokeWidth={7}
        strokeLinecap="round"
        fill="none"
      />
      <path d="M152 64 L132 106 L164 86 Z" fill={ink} />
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

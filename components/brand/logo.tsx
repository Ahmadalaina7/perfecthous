import { cn } from "@/lib/utils";

/**
 * Beeldmerk: het huis van gereedschap van het visitekaartje, getekend als
 * metaalvlak met een donkere omtrek in plaats van als 3D-mockup.
 *
 * Ontwerpregels die hieronder vastliggen:
 *
 * - Elk element heeft een lichte metaalvulling (`--color-steel`) met een donkere
 *   omtrek (`--color-steel-line`), net als op het kaartje. De omtrek houdt de vorm
 *   leesbaar op 30 px; zonder die omtrek wordt het vlak op klein formaat een waas.
 * - Dak en muren zijn 9 dik, symmetrisch om x = 100, met een overstekend dak
 *   waarvan de einden loodrecht zijn afgesneden. De rechtermuur loopt door in de
 *   bek van de moersleutel, links staat de klem.
 * - De ramen zijn 2 × 2 azuren vierkanten van 16 (`--color-azure`), het enige
 *   kleurblok naast de zwaai achter het huis.
 * - Werktuigen blijven doorlopen over het dak heen; er wordt niets uit het dak
 *   gesneden, want zo'n keep leest op klein formaat als een breuk.
 * - Geen micro-detail: geen ribbels op de verfroller, geen groef in de schacht,
 *   geen schroef in de klem. Die verdwijnen op 40 px en worden een grijze waas.
 *
 * De zwaai staat achter het huis, zodat hij onder de moersleutel doorloopt zoals
 * op het kaartje.
 */
const METAL = "var(--color-steel)";
const EDGE = "var(--color-steel-line)";

export function LogoMark({
  className,
  tone = "ink",
  size = 40,
}: {
  className?: string;
  tone?: "ink" | "paper";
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
      data-tone={tone}
    >
      {/* azuren zwaai achter het huis */}
      <path
        fill="var(--color-azure)"
        d="M48 140 C24 148 22 162 48 166 C92 173 132 169 170 157 L167 152 C132 164 92 166 52 159 C36 156 38 148 54 143 Z"
      />

      {/* dak met overstek en de twee muren */}
      <g fill="none" strokeLinecap="butt" strokeLinejoin="miter">
        <path d="M14 88 L100 26 L186 88" stroke={EDGE} strokeWidth={9} />
        <path d="M14 88 L100 26 L186 88" stroke={METAL} strokeWidth={5} />
        <path d="M50 74 V144" stroke={EDGE} strokeWidth={9} />
        <path d="M50 74 V144" stroke={METAL} strokeWidth={5} />
        <path d="M150 74 V136" stroke={EDGE} strokeWidth={9} />
        <path d="M150 74 V136" stroke={METAL} strokeWidth={5} />
      </g>

      {/* ramen: 2 × 2 azuren vierkanten */}
      <g fill="var(--color-azure)">
        <rect x="84" y="82" width="16" height="16" rx="1" />
        <rect x="104" y="82" width="16" height="16" rx="1" />
        <rect x="84" y="104" width="16" height="16" rx="1" />
        <rect x="104" y="104" width="16" height="16" rx="1" />
      </g>

      {/* moersleutel: klem links, schacht, open bek rechts */}
      <rect
        x="54"
        y="118"
        width="16"
        height="30"
        rx="4"
        fill={METAL}
        stroke={EDGE}
        strokeWidth={2}
      />
      <path d="M64 132 H120" stroke={EDGE} strokeWidth={9} strokeLinecap="round" />
      <path d="M64 132 H120" stroke={METAL} strokeWidth={5} strokeLinecap="round" />
      <g fill="none" strokeLinecap="butt">
        <path
          d="M142.5 120.7 A13 13 0 1 1 129.5 120.7"
          stroke={EDGE}
          strokeWidth={9}
        />
        <path
          d="M142.5 120.7 A13 13 0 1 1 129.5 120.7"
          stroke={METAL}
          strokeWidth={5}
        />
      </g>

      {/* verfroller linksboven: rol, beugel, greep met ophanggat */}
      <path d="M18 44 L54 28" stroke={EDGE} strokeWidth={22} strokeLinecap="round" />
      <path d="M18 44 L54 28" stroke={METAL} strokeWidth={18} strokeLinecap="round" />
      <path d="M52 38 L62 50" stroke={EDGE} strokeWidth={8} strokeLinecap="round" />
      <path d="M52 38 L62 50" stroke={METAL} strokeWidth={4} strokeLinecap="round" />
      <path d="M62 52 L76 70" stroke={EDGE} strokeWidth={18} strokeLinecap="round" />
      <path d="M62 52 L76 70" stroke={METAL} strokeWidth={14} strokeLinecap="round" />
      <circle cx="72" cy="64" r="4" stroke={EDGE} strokeWidth={2} />

      {/* troffel rechts: greep met gat, korte hals, blad over het dak */}
      <path d="M168 24 L176 46" stroke={EDGE} strokeWidth={14} strokeLinecap="round" />
      <path d="M168 24 L176 46" stroke={METAL} strokeWidth={10} strokeLinecap="round" />
      <circle cx="174" cy="30" r="4" stroke={EDGE} strokeWidth={2} />
      <path d="M170 50 L162 58" stroke={EDGE} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M170 50 L162 58" stroke={METAL} strokeWidth={2} strokeLinecap="round" />
      <path
        d="M162 54 C173 62 172 80 160 92 L146 100 C139 90 138 74 144 62 Z"
        fill={METAL}
        stroke={EDGE}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Volledig logo: beeldmerk + woordmerk in kapitalen, zoals op het aangeleverde
 * logo. Woordmerk in DM Sans, vet en met ruime letterafstand; daaronder de
 * tagline in dezelfde kapitalen, kleiner en met meer spatiëring. De delen van de
 * tagline staan van elkaar met een azuren streep, net als op het kaartje.
 *
 * Het woordmerk is echte tekst (geen pad), dus het blijft scherp, staat in de
 * toegankelijke naam en kan per taal verschillen. De tagline komt uit
 * `lib/i18n/dict/common.ts` (`logoTagline`) en gebruikt `|` als scheiding.
 */
export function Logo({
  tone = "ink",
  className,
  markSize = 40,
  showTagline = true,
  tagline = "Bouw | Installatie",
}: {
  tone?: "ink" | "paper";
  className?: string;
  markSize?: number;
  showTagline?: boolean;
  /** Regel onder het woordmerk; volgt de taal van de pagina. */
  tagline?: string;
}) {
  const parts = tagline.split("|").map((part) => part.trim());
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <LogoMark tone={tone} size={markSize} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-brand text-[0.8125rem] font-bold tracking-[0.07em] uppercase",
            tone === "paper" ? "text-paper" : "text-ink",
          )}
        >
          Perfect House
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-1.5 font-sans text-[0.5625rem] font-medium tracking-[0.22em] uppercase",
              tone === "paper" ? "text-paper/60" : "text-muted",
            )}
          >
            {parts.map((part, index) => (
              <span key={part}>
                {index > 0 && (
                  <span aria-hidden className="mx-1.5 text-azure">
                    |
                  </span>
                )}
                {part}
              </span>
            ))}
          </span>
        )}
      </span>
    </span>
  );
}

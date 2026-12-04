import { cn } from "@/lib/utils";

/**
 * Beeldmerk: het huis van gereedschap van het visitekaartje, maar uitgevoerd als
 * een strak pictogram in plaats van als natekening van de 3D-mockup.
 *
 * Ontwerpregels die hieronder vastliggen:
 *
 * - Eén lijndikte voor de bouw: dak en muren zijn allebei 9. Daarbinnen zijn de
 *   werktuigen iets lichter (5,5–9,5), zodat het huis altijd de hoofdvorm blijft.
 * - Alles staat op dezelfde 4-punts maatvoering (viewBox 200 × 155) en is
 *   symmetrisch om x = 95; de ramen zijn het enige kleurblok.
 * - Geen micro-detail: geen groef in de sleutelschacht, geen ophanggaten, geen
 *   schaduw. Die verdwijnen op 38 px en worden dan een grijze waas.
 * - Werktuigen die het dak kruisen blijven doorlopen; er wordt niets uit het dak
 *   gesneden, want zo'n keep leest op klein formaat als een breuk.
 * - De azuren zwaai onder het huis is de enige decoratie: een dunne streek die
 *   naar beide kanten uitloopt, zoals op het kaartje.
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
      height={(size * 155) / 200}
      viewBox="0 0 200 155"
      fill="none"
      aria-hidden
      focusable="false"
      className={cn("shrink-0", className)}
    >
      {/* dak en muren */}
      <g stroke={ink} strokeLinejoin="miter" strokeLinecap="butt" fill="none">
        <path d="M12 78 L95 14 L178 78" strokeWidth={9} />
        <path d="M38 62 V132" strokeWidth={9} />
        <path d="M152 62 V126" strokeWidth={9} />
      </g>

      {/* troffel: greep boven het dak, steel, blad binnen de muren */}
      <path
        d="M143 18 L149 34"
        stroke={ink}
        strokeWidth={11}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M148 36 L133 56"
        stroke={ink}
        strokeWidth={5.5}
        strokeLinecap="round"
        fill="none"
      />
      <path d="M129 58 L145 72 L134 100 L119 80 Z" fill={ink} />

      {/* moersleutel: kophuis links, schacht, open ring rechts */}
      <rect x="36" y="114" width="26" height="21" rx="4" fill={ink} />
      <rect x="50" y="120" width="100" height="9" fill={ink} />
      <path
        d="M171.6 131.9 A11 11 0 1 1 171.6 120.1"
        stroke={ink}
        strokeWidth={8.5}
        strokeLinecap="butt"
        fill="none"
      />

      {/* ramen */}
      <g fill="var(--color-azure)">
        <rect x="79" y="64" width="14" height="14" rx="1.5" />
        <rect x="98" y="64" width="14" height="14" rx="1.5" />
        <rect x="79" y="83" width="14" height="14" rx="1.5" />
        <rect x="98" y="83" width="14" height="14" rx="1.5" />
      </g>

      {/* verfroller met beugel en knop, linksboven over het dak */}
      <rect
        x="6"
        y="16.5"
        width="50"
        height="17"
        rx="8.5"
        fill={ink}
        transform="rotate(-45 31 25)"
      />
      <path
        d="M43 37 L49 45"
        stroke={ink}
        strokeWidth={6.5}
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="57" cy="58" r="6.5" stroke={ink} strokeWidth={5} fill="none" />

      {/* de azuren zwaai onder het huis */}
      <path
        fill="var(--color-azure)"
        d="M14 136 C54 148 120 149 168 136 L168 139.5 C120 152 54 151 14 139.5 Z"
      />
    </svg>
  );
}

/**
 * Volledig logo: beeldmerk + woordmerk in kapitalen, zoals op het aangeleverde
 * logo. Woordmerk in DM Sans 600 met ruime letterafstand, daaronder de tagline in
 * dezelfde kapitalen maar kleiner en met meer spatiëring, zodat er één tekstblok
 * ontstaat. Het woordmerk is echte tekst (geen pad), dus het blijft scherp, staat
 * in de toegankelijke naam en kan per taal verschillen.
 */
export function Logo({
  tone = "ink",
  className,
  markSize = 40,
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
    <span className={cn("flex items-center gap-3", className)}>
      <LogoMark tone={tone} size={markSize} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-brand text-[0.8125rem] font-semibold tracking-[0.07em] uppercase",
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
            {tagline}
          </span>
        )}
      </span>
    </span>
  );
}

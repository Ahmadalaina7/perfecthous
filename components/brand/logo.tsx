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
 * Beeldmerk: het huis van gereedschap van het visitekaartje. De vorm is
 * dezelfde als op het kaartje, maar strak getekend: elk element heeft een
 * metaalverloop (`--color-steel-hi` → `--color-steel-low`) met een donkere
 * omtrek (`--color-steel-line`), net als de chrome van het origineel.
 *
 * Ontwerpregels die hieronder vastliggen:
 *
 * - De omtrek is niet optioneel: zonder die donkere rand wordt het lichte
 *   metaal op 30 px een waas. De vulling draagt de chrome, de rand de vorm.
 * - Dak en muren zijn 9 dik, symmetrisch om x = 100, met een overstekend dak
 *   waarvan de einden loodrecht zijn afgesneden. De rechtermuur loopt door in de
 *   bek van de moersleutel, links staat de klem.
 * - De ramen zijn 2 × 2 azuren vierkanten van 16 met een eigen azuren verloop;
 *   de zwaai achter het huis is het tweede kleurstuk.
 * - Werktuigen blijven doorlopen over het dak heen; er wordt niets uit het dak
 *   gesneden, want zo'n keep leest op klein formaat als een breuk.
 * - Geen micro-detail: de ribbels op de verfroller zijn twee strepen, geen
 *   tiental, en de schacht heeft geen groef. Meer detail wordt op 40 px een
 *   grijze waas.
 *
 * De verloop-id's krijgen een suffix mee (`markId`), zodat twee beeldmerken op
 * één pagina geen dubbele id's in het document zetten.
 */
const EDGE = "var(--color-steel-line)";

export function LogoMark({
  className,
  size = 40,
  markId,
}: {
  className?: string;
  size?: number;
  /** Suffix voor de verloop-id's; verplicht, zodat elk merk unieke id's heeft. */
  markId: string;
}) {
  const metal = `url(#${markId}-metal)`;
  const window = `url(#${markId}-azure)`;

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
      <defs>
        {/* Chroom: hooglicht, donkere band, hooglicht — over het hele merk. */}
        <linearGradient
          id={`${markId}-metal`}
          gradientUnits="userSpaceOnUse"
          x1="12"
          y1="16"
          x2="150"
          y2="178"
        >
          <stop offset="0" stopColor="var(--color-steel)" />
          <stop offset="0.25" stopColor="var(--color-steel-hi)" />
          <stop offset="0.5" stopColor="var(--color-steel-low)" />
          <stop offset="0.75" stopColor="var(--color-steel-hi)" />
          <stop offset="1" stopColor="var(--color-steel)" />
        </linearGradient>
        <linearGradient
          id={`${markId}-azure`}
          gradientUnits="userSpaceOnUse"
          x1="84"
          y1="80"
          x2="122"
          y2="122"
        >
          <stop offset="0" stopColor="var(--color-azure-light)" />
          <stop offset="1" stopColor="var(--color-azure-deep)" />
        </linearGradient>
      </defs>

      {/* azuren zwaai achter het huis */}
      <path
        fill={window}
        d="M48 140 C24 148 22 162 48 166 C92 173 132 169 170 157 L167 152 C132 164 92 166 52 159 C36 156 38 148 54 143 Z"
      />

      {/* dak met overstek en de twee muren */}
      <g fill="none" strokeLinecap="butt" strokeLinejoin="miter">
        <path d="M14 88 L100 26 L186 88" stroke={EDGE} strokeWidth={9} />
        <path d="M14 88 L100 26 L186 88" stroke={metal} strokeWidth={5} />
        <path d="M50 74 V144" stroke={EDGE} strokeWidth={9} />
        <path d="M50 74 V144" stroke={metal} strokeWidth={5} />
        <path d="M150 74 V136" stroke={EDGE} strokeWidth={9} />
        <path d="M150 74 V136" stroke={metal} strokeWidth={5} />
      </g>

      {/* ramen: 2 × 2 azuren vierkanten */}
      <g fill={window}>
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
        fill={metal}
        stroke={EDGE}
        strokeWidth={2}
      />
      <path d="M64 132 H120" stroke={EDGE} strokeWidth={9} strokeLinecap="round" />
      <path d="M64 132 H120" stroke={metal} strokeWidth={5} strokeLinecap="round" />
      <g fill="none" strokeLinecap="butt">
        <path
          d="M142.5 120.7 A13 13 0 1 1 129.5 120.7"
          stroke={EDGE}
          strokeWidth={9}
        />
        <path
          d="M142.5 120.7 A13 13 0 1 1 129.5 120.7"
          stroke={metal}
          strokeWidth={5}
        />
      </g>

      {/* verfroller linksboven: rol met twee ribbels, beugel, greep met gat */}
      <path d="M18 44 L54 28" stroke={EDGE} strokeWidth={22} strokeLinecap="round" />
      <path d="M18 44 L54 28" stroke={metal} strokeWidth={18} strokeLinecap="round" />
      <g stroke={EDGE} strokeWidth={1.6} strokeLinecap="round">
        <path d="M25.5 44 L28 38" />
        <path d="M33 40.6 L35.5 34.6" />
      </g>
      <path d="M52 38 L62 50" stroke={EDGE} strokeWidth={8} strokeLinecap="round" />
      <path d="M52 38 L62 50" stroke={metal} strokeWidth={4} strokeLinecap="round" />
      <path d="M62 52 L76 70" stroke={EDGE} strokeWidth={18} strokeLinecap="round" />
      <path d="M62 52 L76 70" stroke={metal} strokeWidth={14} strokeLinecap="round" />
      <circle cx="72" cy="64" r="4" stroke={EDGE} strokeWidth={2} />

      {/* troffel rechts: greep met gat, korte hals, blad met vouwlijn */}
      <path d="M168 24 L176 46" stroke={EDGE} strokeWidth={14} strokeLinecap="round" />
      <path d="M168 24 L176 46" stroke={metal} strokeWidth={10} strokeLinecap="round" />
      <circle cx="174" cy="30" r="4" stroke={EDGE} strokeWidth={2} />
      <path d="M170 50 L162 58" stroke={EDGE} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M170 50 L162 58" stroke={metal} strokeWidth={2} strokeLinecap="round" />
      <path
        d="M162 54 C173 62 172 80 160 92 L146 100 C139 90 138 74 144 62 Z"
        fill={metal}
        stroke={EDGE}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <path d="M160 58 L152 78" stroke={EDGE} strokeWidth={1.6} strokeLinecap="round" />
    </svg>
  );
}

/**
 * Volledig logo: beeldmerk + woordmerk in kapitalen, zoals op het aangeleverde
 * kaartje. Het woordmerk is chroom (`.logo-wordmark`: verloop in de letters met
 * een dunne donkere rand, zodat het op 13 px leesbaar blijft). Daaronder staat
 * per taal de tagline met de zes diensten uit `lib/i18n/dict/common.ts`
 * (`logoTagline`), in kleine kapitalen met een azuren streep tussen de delen.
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
  markId,
  showTagline = true,
  tagline = "Schilderwerk | Stucwerk | Tegelwerk | Gibswerk | Elektrisch werk | Reparatie",
}: {
  tone?: "ink" | "paper";
  className?: string;
  markSize?: number;
  /** Suffix voor de verloop-id's; verplicht, zodat elk merk unieke id's heeft. */
  markId: string;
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
        <LogoMark size={markSize} markId={markId} />
        <span className="flex flex-col leading-none">
          <span
            data-tone={tone}
            className={cn(
              "logo-wordmark font-brand text-[0.8125rem] font-bold tracking-[0.07em] uppercase",
              tone === "paper" ? "text-paper" : "text-ink",
            )}
          >
            Perfect House
          </span>
        </span>
      </span>
      {showTagline && (
        <span
          className={cn(
            "mt-2.5 flex flex-col gap-y-1 font-sans text-[0.5rem] font-medium tracking-[0.12em] uppercase",
            tone === "paper" ? "text-paper/60" : "text-muted",
          )}
        >
          {rows.map((row) => (
            <span key={row.join()} className="flex flex-wrap items-center gap-x-1.5">
              {row.map((part, index) => (
                <Fragment key={part}>
                  {index > 0 && (
                    <span aria-hidden className="text-azure">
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

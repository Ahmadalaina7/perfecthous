import Image from "next/image";
import { Fragment } from "react";
import { cn } from "@/lib/utils";

/** Diensten per regel in de tagline. Zes diensten worden zo twee vaste regels. */
const SERVICES_PER_ROW = 3;

/** Het merk van het visitekaartje, één beeld met transparante achtergrond. */
const LOGO_SRC = "/images/logo/perfect-house.webp";
const LOGO_WIDTH = 778;
const LOGO_HEIGHT = 180;

function rowsOf<T>(items: T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let index = 0; index < items.length; index += size) {
    rows.push(items.slice(index, index + size));
  }
  return rows;
}

/**
 * Het merk van het visitekaartje: het chrome huis van gereedschap met de blauwe
 * ramen en de blauwe zwaai, en het woordmerk PERFECT HOUSE in chrome. De klant
 * wil dit merk precies zo op de site, dus het is één beeld
 * (`public/images/logo/perfect-house.webp`) en geen getekende SVG meer.
 *
 * Ontwerpregels die hieronder vastliggen:
 *
 * - De kleine dienstenregel onder het woordmerk is uit het bestand gehaald: op
 *   40 px is die 4 px hoog en leest hij als een grijze streep. De tagline staat
 *   daarom als tekst onder het logo, in de taal van de pagina.
 * - Het beeld heeft een transparante achtergrond, dus het werkt op papier en op
 *   inkt zonder tweede bestand.
 * - `markSize` is de hoogte van het hele merk; de breedte volgt (4,3 : 1).
 *   Onder sm krijgt de header een kleinere maat mee (`min(2.5rem, 10.6vw)`),
 *   anders past het merk op 320 px niet naast de taalkeuze en de menuknop.
 * - Het merk is een beeld, dus de naam staat in `alt`; de link eromheen heeft
 *   daarnaast een `aria-label` met dezelfde naam.
 */
export function Logo({
  tone = "ink",
  className,
  markSize = 40,
  showTagline = true,
  tagline = "Schilderwerk | Stucwerk | Tegelwerk | Gibswerk | Elektrisch werk | Reparatie",
  priority = false,
}: {
  tone?: "ink" | "paper";
  className?: string;
  /** Hoogte van het merk (px of een CSS-lengte); de breedte volgt. */
  markSize?: number | string;
  showTagline?: boolean;
  /** Regel onder het merk; volgt de taal van de pagina. */
  tagline?: string;
  /** Zet het beeld in de eerste laadronde (header). */
  priority?: boolean;
}) {
  const parts = tagline
    .split("|")
    .map((part) => part.trim())
    .filter(Boolean);
  const rows = rowsOf(parts, SERVICES_PER_ROW);

  return (
    <span className={cn("flex flex-col", className)}>
      <Image
        src={LOGO_SRC}
        alt="Perfect House"
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        priority={priority}
        style={{ height: markSize, width: "auto" }}
        className="logo-image shrink-0 self-start"
      />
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

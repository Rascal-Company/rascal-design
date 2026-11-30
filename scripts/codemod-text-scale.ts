/**
 * Codemod: mielivaltaiset tekstikoot tekstiasteikkoon (tyylikirjasto, RAS-1623).
 *
 * Korvaa `text-[Npx]`-luokat src/-hakemistossa asteikon rooleilla, jotka on
 * määritelty tiedostossa src/styles/tokens.css:
 *
 *   9, 10, 11 px      -> text-caption  (11/16)
 *   12, 12.5, 13 px   -> text-body-sm  (13/20)
 *   15 px             -> text-body     (15/24)
 *   muut              -> lähin porras  (tasapelissä pienempi)
 *
 * Muunnin (`sm:`, `hover:`) ja rivivälin pääte (`text-[11px]/4`) säilyvät,
 * koska ne ovat luokan ulkopuolella. Ajo on idempotentti.
 *
 * Käyttö:
 *   npx tsx scripts/codemod-text-scale.ts          # kirjoittaa muutokset
 *   npx tsx scripts/codemod-text-scale.ts --dry    # vain yhteenveto
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const SCALE: ReadonlyArray<readonly [string, number]> = [
  ["caption", 11],
  ["body-sm", 13],
  ["body", 15],
  ["title-sm", 17],
  ["title", 20],
  ["headline", 28],
  ["display", 40],
];

/** Sovitut poikkeukset lähimmän portaan säännöstä (ks. selvitys 2.1). */
const EXPLICIT: Record<string, string> = {
  "9": "caption",
  "10": "caption",
  "11": "caption",
  "12": "body-sm",
  "12.5": "body-sm",
  "13": "body-sm",
  "15": "body",
};

export function roleForPx(px: number): string {
  const explicit = EXPLICIT[String(px)];
  if (explicit) return explicit;
  let best = SCALE[0]!;
  for (const step of SCALE) {
    const d = Math.abs(step[1] - px);
    const bestD = Math.abs(best[1] - px);
    if (d < bestD) best = step;
  }
  return best[0];
}

const PATTERN = /(?<![\w-])text-\[(\d+(?:\.\d+)?)px\]/g;

export function transform(source: string): { out: string; count: number } {
  let count = 0;
  const out = source.replace(PATTERN, (_m, px: string) => {
    count += 1;
    return `text-${roleForPx(Number(px))}`;
  });
  return { out, count };
}

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name !== "node_modules") walk(full, out);
    } else if (/\.(tsx?|jsx?)$/.test(name) && !/\.spec\.[jt]sx?$/.test(name)) {
      out.push(full);
    }
  }
  return out;
}


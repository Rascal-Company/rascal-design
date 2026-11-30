/**
 * rascal-design-codemod: mekaaninen ensimmäinen kierros siirrossa
 * tyylikirjastoon. Tarkista AINA tulos diffistä ennen commitia.
 *
 *   npx rascal-design-codemod colors [--accent blue] [--dry] <polku>...
 *     Tailwindin sävynumerot rooleiksi (text-gray-500 -> text-muted-foreground).
 *   npx rascal-design-codemod text [--dry] <polku>...
 *     text-[13px] -> tekstiasteikko (text-body-sm).
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  collect,
  setAccent,
  transform as colors,
} from "./codemod-color-roles";
import { transform as textScale } from "./codemod-text-scale";

export function run(argv: string[]): number {
  const [mode, ...rest] = argv;
  const dry = rest.includes("--dry");
  const accentIdx = rest.indexOf("--accent");
  const accent = accentIdx >= 0 ? rest[accentIdx + 1] : "orange";
  const targets = rest.filter(
    (a, i) => !a.startsWith("--") && !(accentIdx >= 0 && i === accentIdx + 1),
  );
  if ((mode !== "colors" && mode !== "text") || targets.length === 0) {
    console.error(
      "Käyttö: rascal-design-codemod <colors|text> [--accent blue] [--dry] <polku>...",
    );
    return 1;
  }
  if (accent !== "orange" && accent !== "blue") {
    console.error(`Tuntematon aksentti: ${accent} (orange | blue)`);
    return 1;
  }
  setAccent(accent);
  const transform = mode === "colors" ? colors : textScale;
  let files = 0;
  let total = 0;
  for (const target of targets) {
    for (const file of collect(resolve(target), [])) {
      const src = readFileSync(file, "utf8");
      const { out, count } = transform(src);
      if (count === 0) continue;
      files += 1;
      total += count;
      if (!dry) writeFileSync(file, out);
    }
  }
  console.log(`${dry ? "[dry] " : ""}${total} luokkaa ${files} tiedostossa.`);
  return 0;
}

process.exit(run(process.argv.slice(2)));

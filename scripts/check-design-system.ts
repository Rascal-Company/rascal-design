/**
 * Tyylikirjaston vahti (@rascal/theme). Sama vahti jokaisessa Rascalin
 * frontissa: laskee komponenttikoodin rikkomukset, joita uuteen koodiin ei
 * saa tulla, ja vertaa niitä repon omaan lähtötasoon. Luvut saavat vain
 * laskea.
 *
 *   hex         kovakoodattu hex-väri ("#0f172a")
 *   shade       Tailwindin numeroitu värisävy (text-gray-500, bg-blue-50)
 *   textPx      mielivaltainen tekstikoko (text-[11px])
 *   rawButton   raaka <button> komponentin <Button> sijaan
 *   inlineStyle inline-tyyli style={{ ... }}
 *   gradient    liukuväri (bg-gradient-to-*, linear-gradient())
 *   glass       lasipinta (backdrop-blur, backdrop-saturate)
 *
 * Käyttö sovelluksen juuressa:
 *   npx rascal-design-check                 # vertaa lähtötasoon, kaatuu jos kasvoi
 *   npx rascal-design-check --files         # + pahimmat tiedostot
 *   npx rascal-design-check --update        # kirjoita lähtötaso
 *   npx rascal-design-check --strict        # kaatuu myös, jos lähtötaso on vanha
 *   --src <hakemisto>  (toistettava, oletus src)
 *   --exclude <hakemisto>  (toistettava, oletus src/components/ui)
 *   --baseline <tiedosto>  (oletus design-system-baseline.json)
 *
 * Lähtötasoa ei nosteta käsin. Kun siistit koodia, aja --update ja
 * commitoi JSON samassa commitissa.
 */
import {
  existsSync,
  realpathSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export type Metric =
  | "hex"
  | "shade"
  | "textPx"
  | "rawButton"
  | "inlineStyle"
  | "gradient"
  | "glass";
export type Counts = Record<Metric, number>;

export const METRICS: Metric[] = [
  "hex",
  "shade",
  "textPx",
  "rawButton",
  "inlineStyle",
  "gradient",
  "glass",
];

const PALETTE =
  "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|primary|danger";
const PREFIX =
  "bg|text|border|ring|ring-offset|from|via|to|fill|stroke|outline|divide|placeholder|accent|caret|decoration|shadow";

const PATTERNS: Record<Metric, RegExp> = {
  hex: /(?<![\w&/])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})(?![\w-])/g,
  shade: new RegExp(
    `(?<![\\w-])(?:${PREFIX})(?:-[trblxy])?-(?:${PALETTE})-\\d{2,3}(?![\\w])`,
    "g",
  ),
  textPx: /(?<![\w-])text-\[\d+(?:\.\d+)?px\]/g,
  rawButton: /<button(?=[\s>])/g,
  inlineStyle: /style=\{\{/g,
  gradient:
    /(?<![\w-])bg-(?:gradient-to|linear|radial|conic)-[\w[\]-]+|(?:linear|radial|conic)-gradient\(/g,
  glass: /(?<![\w-])backdrop-(?:blur|saturate)(?:-[\w[\]]+)?/g,
};

export function countSource(source: string): Counts {
  const out = {} as Counts;
  for (const metric of METRICS) {
    out[metric] = source.match(PATTERNS[metric])?.length ?? 0;
  }
  return out;
}

export type Options = {
  root?: string;
  src?: string[];
  exclude?: string[];
  baseline?: string;
};

function resolveOptions(o: Options = {}) {
  const root = resolve(o.root ?? process.cwd());
  return {
    root,
    src: (o.src?.length ? o.src : ["src"]).map((d) => join(root, d)),
    exclude: (o.exclude?.length ? o.exclude : ["src/components/ui"]).map((d) =>
      join(root, d),
    ),
    baseline: resolve(root, o.baseline ?? "design-system-baseline.json"),
  };
}

const SOURCE = /\.(tsx|jsx)$/;
const SPEC = /\.(spec|test)\.(tsx|jsx)$/;

function walk(dir: string, exclude: string[], out: string[] = []): string[] {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name !== "node_modules" && !name.startsWith(".") && !exclude.includes(full)) {
        walk(full, exclude, out);
      }
    } else if (SOURCE.test(name) && !SPEC.test(name)) {
      out.push(full);
    }
  }
  return out;
}

export type FileReport = { file: string; counts: Counts };

export function analyzeDesignSystem(options: Options = {}): {
  totals: Counts;
  files: FileReport[];
} {
  const o = resolveOptions(options);
  const totals = Object.fromEntries(METRICS.map((m) => [m, 0])) as Counts;
  const files: FileReport[] = [];
  for (const dir of o.src) {
    for (const file of walk(dir, o.exclude)) {
      const counts = countSource(readFileSync(file, "utf8"));
      for (const m of METRICS) totals[m] += counts[m];
      if (METRICS.some((m) => counts[m] > 0)) {
        files.push({ file: relative(o.root, file), counts });
      }
    }
  }
  return { totals, files };
}

export function readBaseline(options: Options = {}): Counts {
  return JSON.parse(
    readFileSync(resolveOptions(options).baseline, "utf8"),
  ) as Counts;
}

function parseArgs(argv: string[]): Options & { flags: Set<string> } {
  const src: string[] = [];
  const exclude: string[] = [];
  let baseline: string | undefined;
  const flags = new Set<string>();
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--src") src.push(argv[++i] ?? "");
    else if (a === "--exclude") exclude.push(argv[++i] ?? "");
    else if (a === "--baseline") baseline = argv[++i];
    else if (a) flags.add(a);
  }
  return { src, exclude, baseline, flags };
}

export function main(argv: string[] = process.argv.slice(2)): number {
  const { flags, ...options } = parseArgs(argv);
  const { totals, files } = analyzeDesignSystem(options);
  const file = resolveOptions(options).baseline;
  if (flags.has("--update")) {
    writeFileSync(file, `${JSON.stringify(totals, null, 2)}\n`);
    console.log("Lähtötaso päivitetty:", totals);
    return 0;
  }
  if (!existsSync(file)) {
    console.error(
      `Lähtötaso puuttuu (${relative(process.cwd(), file)}). Aja ensin --update.`,
    );
    return 1;
  }
  const baseline = readBaseline(options);
  for (const m of METRICS) {
    const diff = totals[m] - (baseline[m] ?? 0);
    const sign = diff > 0 ? `+${diff}` : String(diff);
    console.log(
      `${m.padEnd(12)} ${String(totals[m]).padStart(5)}  (lähtötaso ${baseline[m] ?? 0}, ${sign})`,
    );
  }
  if (flags.has("--files")) {
    const score = (f: FileReport) =>
      METRICS.reduce((s, m) => s + f.counts[m], 0);
    for (const f of [...files].sort((a, b) => score(b) - score(a)).slice(0, 30)) {
      console.log(`${String(score(f)).padStart(4)}  ${f.file}`, f.counts);
    }
  }
  const worse = METRICS.filter((m) => totals[m] > (baseline[m] ?? 0));
  if (worse.length) {
    console.error(`Rikkomuksia tuli lisää: ${worse.join(", ")}`);
    return 1;
  }
  if (flags.has("--strict") && METRICS.some((m) => totals[m] < (baseline[m] ?? 0))) {
    console.error("Lähtötaso on vanha: aja --update ja commitoi JSON.");
    return 1;
  }
  return 0;
}

// Ajetaanko tiedosto suoraan (myös npm/pnpm-binin symlinkin kautta)?
function isDirectRun(): boolean {
  const arg = process.argv[1];
  if (!arg) return false;
  try {
    return realpathSync(arg) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
}

if (isDirectRun()) {
  process.exit(main());
}

#!/usr/bin/env node

// scripts/check-design-system.ts
import {
  existsSync,
  realpathSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync
} from "fs";
import { join, relative, resolve } from "path";
import { fileURLToPath } from "url";
var METRICS = [
  "hex",
  "shade",
  "textPx",
  "rawButton",
  "inlineStyle",
  "gradient",
  "glass"
];
var PALETTE = "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|primary|danger";
var PREFIX = "bg|text|border|ring|ring-offset|from|via|to|fill|stroke|outline|divide|placeholder|accent|caret|decoration|shadow";
var PATTERNS = {
  hex: /(?<![\w&/])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})(?![\w-])/g,
  shade: new RegExp(
    `(?<![\\w-])(?:${PREFIX})(?:-[trblxy])?-(?:${PALETTE})-\\d{2,3}(?![\\w])`,
    "g"
  ),
  textPx: /(?<![\w-])text-\[\d+(?:\.\d+)?px\]/g,
  rawButton: /<button(?=[\s>])/g,
  inlineStyle: /style=\{\{/g,
  gradient: /(?<![\w-])bg-(?:gradient-to|linear|radial|conic)-[\w[\]-]+|(?:linear|radial|conic)-gradient\(/g,
  glass: /(?<![\w-])backdrop-(?:blur|saturate)(?:-[\w[\]]+)?/g
};
function countSource(source) {
  const out = {};
  for (const metric of METRICS) {
    out[metric] = source.match(PATTERNS[metric])?.length ?? 0;
  }
  return out;
}
function resolveOptions(o = {}) {
  const root = resolve(o.root ?? process.cwd());
  return {
    root,
    src: (o.src?.length ? o.src : ["src"]).map((d) => join(root, d)),
    exclude: (o.exclude?.length ? o.exclude : ["src/components/ui"]).map(
      (d) => join(root, d)
    ),
    baseline: resolve(root, o.baseline ?? "design-system-baseline.json")
  };
}
var SOURCE = /\.(tsx|jsx)$/;
var SPEC = /\.(spec|test)\.(tsx|jsx)$/;
function walk(dir, exclude, out = []) {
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
function analyzeDesignSystem(options = {}) {
  const o = resolveOptions(options);
  const totals = Object.fromEntries(METRICS.map((m) => [m, 0]));
  const files = [];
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
function readBaseline(options = {}) {
  return JSON.parse(
    readFileSync(resolveOptions(options).baseline, "utf8")
  );
}
function parseArgs(argv) {
  const src = [];
  const exclude = [];
  let baseline;
  const flags = /* @__PURE__ */ new Set();
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--src") src.push(argv[++i] ?? "");
    else if (a === "--exclude") exclude.push(argv[++i] ?? "");
    else if (a === "--baseline") baseline = argv[++i];
    else if (a) flags.add(a);
  }
  return { src, exclude, baseline, flags };
}
function main(argv = process.argv.slice(2)) {
  const { flags, ...options } = parseArgs(argv);
  const { totals, files } = analyzeDesignSystem(options);
  const file = resolveOptions(options).baseline;
  if (flags.has("--update")) {
    writeFileSync(file, `${JSON.stringify(totals, null, 2)}
`);
    console.log("L\xE4ht\xF6taso p\xE4ivitetty:", totals);
    return 0;
  }
  if (!existsSync(file)) {
    console.error(
      `L\xE4ht\xF6taso puuttuu (${relative(process.cwd(), file)}). Aja ensin --update.`
    );
    return 1;
  }
  const baseline = readBaseline(options);
  for (const m of METRICS) {
    const diff = totals[m] - (baseline[m] ?? 0);
    const sign = diff > 0 ? `+${diff}` : String(diff);
    console.log(
      `${m.padEnd(12)} ${String(totals[m]).padStart(5)}  (l\xE4ht\xF6taso ${baseline[m] ?? 0}, ${sign})`
    );
  }
  if (flags.has("--files")) {
    const score = (f) => METRICS.reduce((s, m) => s + f.counts[m], 0);
    for (const f of [...files].sort((a, b) => score(b) - score(a)).slice(0, 30)) {
      console.log(`${String(score(f)).padStart(4)}  ${f.file}`, f.counts);
    }
  }
  const worse = METRICS.filter((m) => totals[m] > (baseline[m] ?? 0));
  if (worse.length) {
    console.error(`Rikkomuksia tuli lis\xE4\xE4: ${worse.join(", ")}`);
    return 1;
  }
  if (flags.has("--strict") && METRICS.some((m) => totals[m] < (baseline[m] ?? 0))) {
    console.error("L\xE4ht\xF6taso on vanha: aja --update ja commitoi JSON.");
    return 1;
  }
  return 0;
}
function isDirectRun() {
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
export {
  METRICS,
  analyzeDesignSystem,
  countSource,
  main,
  readBaseline
};

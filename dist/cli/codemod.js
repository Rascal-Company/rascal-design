#!/usr/bin/env node

// scripts/codemod-cli.ts
import { readFileSync as readFileSync3, writeFileSync as writeFileSync3 } from "fs";
import { resolve as resolve3 } from "path";

// scripts/codemod-color-roles.ts
import { readdirSync, statSync } from "fs";
import { join } from "path";
var NEUTRAL = /* @__PURE__ */ new Set(["gray", "slate", "zinc", "neutral", "stone"]);
var STATUS = {
  green: "success",
  emerald: "success",
  amber: "warning",
  yellow: "warning",
  red: "destructive",
  rose: "destructive",
  danger: "destructive",
  blue: "info",
  sky: "info",
  orange: "primary",
  primary: "primary"
};
var STATUS_BLUE = {
  ...STATUS,
  blue: "primary",
  sky: "primary",
  orange: "warning"
};
var statusMap = STATUS;
function setAccent(accent) {
  statusMap = accent === "blue" ? STATUS_BLUE : STATUS;
}
function kindOf(prefix) {
  if (prefix === "bg") return "bg";
  if (prefix === "text" || prefix === "fill" || prefix === "stroke")
    return "text";
  if (/^(border(-[trblxy])?|ring|ring-offset|divide|outline)$/.test(prefix))
    return "line";
  return null;
}
function neutralRole(kind, shade) {
  if (kind === "bg") {
    if (shade <= 100) return "muted";
    if (shade <= 300) return "border";
    if (shade <= 500) return "muted-foreground";
    return "foreground";
  }
  if (kind === "text") {
    if (shade <= 100) return "background";
    if (shade <= 300) return "border";
    if (shade <= 600) return "muted-foreground";
    return "foreground";
  }
  if (shade <= 300) return "border";
  if (shade <= 500) return "muted-foreground";
  return "foreground";
}
function statusRole(kind, role, shade) {
  if (kind === "bg") {
    if (shade <= 100) return `${role}-subtle`;
    if (shade <= 300) return `${role}/30`;
    if (shade <= 500) return role;
    if (role === "primary" && shade === 600) return "primary-hover";
    return `${role}-strong`;
  }
  if (kind === "text") {
    if (shade <= 100) return `${role}-subtle`;
    if (shade <= 300) return null;
    if (role === "primary") return shade >= 500 ? "primary-strong" : "primary";
    if (shade <= 500) return role;
    return `${role}-strong`;
  }
  if (shade <= 50) return `${role}-subtle`;
  if (shade <= 300) return `${role}/30`;
  if (shade <= 600) return role;
  return `${role}-strong`;
}
var PREFIX = "bg|text|fill|stroke|border(?:-[trblxy])?|ring-offset|ring|divide|outline";
var FAMILY = [...NEUTRAL, ...Object.keys(STATUS)].join("|");
var CLASS_RE = new RegExp(
  `(?<![\\w-])((?:[\\w-]+:)*)(${PREFIX})-(${FAMILY})-(\\d{2,3})(\\/\\d{1,3})?(!?)(?![\\w-])`,
  "g"
);
var DARK_RE = new RegExp(
  `[ \\t]+(?:[\\w-]+:)*dark:(?:[\\w-]+:)*(?:${PREFIX})-(?:${FAMILY})-\\d{2,3}(?:\\/\\d{1,3})?!?(?![\\w-])`,
  "g"
);
function mapClass(variants, prefix, family, shade, opacity, bang) {
  if (variants.split(":").includes("dark")) return "";
  const kind = kindOf(prefix);
  if (!kind) return null;
  let role;
  if (NEUTRAL.has(family)) role = neutralRole(kind, shade);
  else {
    const status = statusMap[family];
    if (!status) return null;
    role = statusRole(kind, status, shade);
  }
  if (!role) return null;
  const suffix = role.includes("/") ? "" : opacity ?? "";
  return `${variants}${prefix}-${role}${suffix}${bang}`;
}
function transform(source) {
  let count = 0;
  let out = source.replace(DARK_RE, () => {
    count += 1;
    return "";
  });
  out = out.replace(
    CLASS_RE,
    (m, variants, prefix, family, shade, opacity, bang) => {
      const next = mapClass(
        variants,
        prefix,
        family,
        Number(shade),
        opacity,
        bang
      );
      if (next === null) return m;
      count += 1;
      return next;
    }
  );
  out = out.replace(
    /className=(["'])([^"'\n]*)\1/g,
    (_m, q, body) => `className=${q}${body.replace(/ {2,}/g, " ").trim()}${q}`
  );
  return { out, count };
}
function collect(path, out) {
  if (statSync(path).isDirectory()) {
    for (const name of readdirSync(path)) {
      if (name === "node_modules" || name.startsWith(".")) continue;
      collect(join(path, name), out);
    }
  } else if (/\.[jt]sx?$/.test(path) && !/\.(spec|test)\.[jt]sx?$/.test(path)) {
    out.push(path);
  }
  return out;
}

// scripts/codemod-text-scale.ts
import { readdirSync as readdirSync2, statSync as statSync2 } from "fs";
import { join as join2 } from "path";
var SCALE = [
  ["caption", 11],
  ["body-sm", 13],
  ["body", 15],
  ["title-sm", 17],
  ["title", 20],
  ["headline", 28],
  ["display", 40]
];
var EXPLICIT = {
  "9": "caption",
  "10": "caption",
  "11": "caption",
  "12": "body-sm",
  "12.5": "body-sm",
  "13": "body-sm",
  "15": "body"
};
function roleForPx(px) {
  const explicit = EXPLICIT[String(px)];
  if (explicit) return explicit;
  let best = SCALE[0];
  for (const step of SCALE) {
    const d = Math.abs(step[1] - px);
    const bestD = Math.abs(best[1] - px);
    if (d < bestD) best = step;
  }
  return best[0];
}
var PATTERN = /(?<![\w-])text-\[(\d+(?:\.\d+)?)px\]/g;
function transform2(source) {
  let count = 0;
  const out = source.replace(PATTERN, (_m, px) => {
    count += 1;
    return `text-${roleForPx(Number(px))}`;
  });
  return { out, count };
}

// scripts/codemod-cli.ts
function run(argv) {
  const [mode, ...rest] = argv;
  const dry = rest.includes("--dry");
  const accentIdx = rest.indexOf("--accent");
  const accent = accentIdx >= 0 ? rest[accentIdx + 1] : "orange";
  const targets = rest.filter(
    (a, i) => !a.startsWith("--") && !(accentIdx >= 0 && i === accentIdx + 1)
  );
  if (mode !== "colors" && mode !== "text" || targets.length === 0) {
    console.error(
      "K\xE4ytt\xF6: rascal-design-codemod <colors|text> [--accent blue] [--dry] <polku>..."
    );
    return 1;
  }
  if (accent !== "orange" && accent !== "blue") {
    console.error(`Tuntematon aksentti: ${accent} (orange | blue)`);
    return 1;
  }
  setAccent(accent);
  const transform3 = mode === "colors" ? transform : transform2;
  let files = 0;
  let total = 0;
  for (const target of targets) {
    for (const file of collect(resolve3(target), [])) {
      const src = readFileSync3(file, "utf8");
      const { out, count } = transform3(src);
      if (count === 0) continue;
      files += 1;
      total += count;
      if (!dry) writeFileSync3(file, out);
    }
  }
  console.log(`${dry ? "[dry] " : ""}${total} luokkaa ${files} tiedostossa.`);
  return 0;
}
process.exit(run(process.argv.slice(2)));
export {
  run
};

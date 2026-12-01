/**
 * Codemod: Tailwindin numeroidut värisävyt väirooleiksi (tyylikirjasto,
 * RAS-1623). Ajetaan vain annetuille tiedostoille tai hakemistoille, koska
 * siirto tehdään näkymä kerrallaan (docs/TYYLIKIRJASTO_SELVITYS.md vaihe D).
 *
 *   neutraalit (gray, slate, zinc, neutral, stone)
 *     bg 50–100 -> bg-muted, 200–300 -> bg-border, 400–500 ->
 *     bg-muted-foreground, 600+ -> bg-foreground
 *     text 50–100 -> text-background, 200–300 -> text-border,
 *     400–600 -> text-muted-foreground, 700+ -> text-foreground
 *     border/ring/divide/outline 50–300 -> *-border, 400–500 ->
 *     *-muted-foreground, 600+ -> *-foreground
 *   tilat: green/emerald -> success, amber/yellow -> warning,
 *     red/rose/danger -> destructive, blue/sky -> info,
 *     orange/primary -> primary
 *     bg 50–100 -> *-subtle, 200–300 -> perusväri/30, 400–500 ->
 *     perusväri, 600+ -> *-strong (valkoinen teksti päällä)
 *     text 50–100 -> *-subtle, 400–500 -> perusväri (ikonit), 600+ ->
 *     *-strong (teksti, 4,5:1); primary-tekstissä 500+ -> primary-strong
 *     border/ring 50 -> *-subtle, 100–300 -> perusväri/30, 400–600 ->
 *     perusväri, 700+ -> *-strong
 *   `dark:`-alkuiset sävyluokat poistetaan: roolit vaihtuvat tummaan
 *   tilaan itse, kun se lisätään (tokens.css).
 *
 * Koristevärit (violet, purple, teal, cyan, indigo, pink, lime, fuchsia) ja
 * liukuvärit (from/via/to) jätetään ennalleen: ne ovat sarja- tai
 * teemavärejä, jotka siirretään käsin chart-1…6-rooleihin.
 *
 * Sininen aksentti (rascal-crm): setAccent("blue") eli CLI:ssä --accent blue.
 *   Silloin blue/sky -> primary (brändiväri) ja orange -> warning.
 *
 * Käyttö: npx rascal-design-codemod colors [--accent blue] [--dry] <polku>...
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const NEUTRAL = new Set(["gray", "slate", "zinc", "neutral", "stone"]);
const STATUS: Record<string, string> = {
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
  primary: "primary",
};

const STATUS_BLUE: Record<string, string> = {
  ...STATUS,
  blue: "primary",
  sky: "primary",
  orange: "warning",
};

let statusMap: Record<string, string> = STATUS;

/** Valitse sovelluksen aksentti ennen transform()-kutsuja. */
export function setAccent(accent: "orange" | "blue"): void {
  statusMap = accent === "blue" ? STATUS_BLUE : STATUS;
}

type Kind = "bg" | "text" | "line";

function kindOf(prefix: string): Kind | null {
  if (prefix === "bg") return "bg";
  if (prefix === "text" || prefix === "fill" || prefix === "stroke")
    return "text";
  if (/^(border(-[trblxy])?|ring|ring-offset|divide|outline)$/.test(prefix))
    return "line";
  return null;
}

function neutralRole(kind: Kind, shade: number): string {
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

function statusRole(kind: Kind, role: string, shade: number): string | null {
  if (kind === "bg") {
    if (shade <= 100) return `${role}-subtle`;
    if (shade <= 300) return `${role}/30`;
    if (shade <= 500) return role;
    // 600+ kantaa yleensä valkoista tekstiä: vain -strong täyttää 4,5:1.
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

const PREFIX =
  "bg|text|fill|stroke|border(?:-[trblxy])?|ring-offset|ring|divide|outline";
const FAMILY = [...NEUTRAL, ...Object.keys(STATUS)].join("|");
/** variants: (prefix)-(family)-(shade)(/opacity)?(!)? */
const CLASS_RE = new RegExp(
  `(?<![\\w-])((?:[\\w-]+:)*)(${PREFIX})-(${FAMILY})-(\\d{2,3})(\\/\\d{1,3})?(!?)(?![\\w-])`,
  "g",
);

const DARK_RE = new RegExp(
  `[ \\t]+(?:[\\w-]+:)*dark:(?:[\\w-]+:)*(?:${PREFIX})-(?:${FAMILY})-\\d{2,3}(?:\\/\\d{1,3})?!?(?![\\w-])`,
  "g",
);

export function mapClass(
  variants: string,
  prefix: string,
  family: string,
  shade: number,
  opacity: string | undefined,
  bang: string,
): string | null {
  if (variants.split(":").includes("dark")) return "";
  const kind = kindOf(prefix);
  if (!kind) return null;
  let role: string | null;
  if (NEUTRAL.has(family)) role = neutralRole(kind, shade);
  else {
    const status = statusMap[family];
    if (!status) return null;
    role = statusRole(kind, status, shade);
  }
  if (!role) return null;
  const suffix = role.includes("/") ? "" : (opacity ?? "");
  return `${variants}${prefix}-${role}${suffix}${bang}`;
}

export function transform(source: string): { out: string; count: number } {
  let count = 0;
  // dark:-sävyt pois välilyönteineen, ettei luokkalistaan jää aukkoja.
  let out = source.replace(DARK_RE, () => {
    count += 1;
    return "";
  });
  out = out.replace(
    CLASS_RE,
    (
      m,
      variants: string,
      prefix: string,
      family: string,
      shade: string,
      opacity: string | undefined,
      bang: string,
    ) => {
      const next = mapClass(
        variants,
        prefix,
        family,
        Number(shade),
        opacity,
        bang,
      );
      if (next === null) return m;
      count += 1;
      return next;
    },
  );
  // Poistetuista dark:-luokista jääneet ylimääräiset välit luokkalistoissa.
  out = out.replace(
    /className=(["'])([^"'\n]*)\1/g,
    (_m, q: string, body: string) =>
      `className=${q}${body.replace(/ {2,}/g, " ").trim()}${q}`,
  );
  return { out, count };
}

export function collect(path: string, out: string[]): string[] {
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


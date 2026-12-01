/**
 * WCAG-kontrastin laskenta OKLCH- ja hex-väreille (tyylikirjasto, RAS-1623).
 *
 * Tokenit on kirjoitettu OKLCH-muodossa (`oklch(0.52 0.135 44)`). Tällä
 * lasketaan, täyttääkö tekstirooli 4,5:1-vaatimuksen pintaansa vasten.
 * Puhdas funktio: ei DOMia, ei riippuvuuksia.
 */

export type Oklch = { l: number; c: number; h: number; alpha: number };

const OKLCH_RE =
  /^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)\s*(?:\/\s*([\d.]+)(%?))?\s*\)$/;

export function parseOklch(value: string): Oklch | null {
  const m = OKLCH_RE.exec(value.trim());
  if (!m) return null;
  const l = Number(m[1]) / (m[2] === "%" ? 100 : 1);
  const alphaRaw = m[5] === undefined ? 1 : Number(m[5]);
  const alpha = m[6] === "%" ? alphaRaw / 100 : alphaRaw;
  return { l, c: Number(m[3]), h: Number(m[4]), alpha };
}

/** OKLCH -> lineaarinen sRGB (0..1, leikattu väliin). */
export function oklchToLinearSrgb({
  l,
  c,
  h,
}: Oklch): [number, number, number] {
  const hr = (h * Math.PI) / 180;
  const a = c * Math.cos(hr);
  const b = c * Math.sin(hr);
  const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = l - 0.0894841775 * a - 1.291485548 * b;
  const L = l_ ** 3;
  const M = m_ ** 3;
  const S = s_ ** 3;
  const r = 4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S;
  const g = -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S;
  const bl = -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S;
  const clamp = (v: number) => Math.min(1, Math.max(0, v));
  return [clamp(r), clamp(g), clamp(bl)];
}

/** WCAG 2.x suhteellinen luminanssi lineaarisesta sRGB:stä. */
export function relativeLuminance(rgb: [number, number, number]): number {
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

/** #rgb tai #rrggbb -> lineaarinen sRGB, tai null. */
export function hexToLinearSrgb(
  value: string,
): [number, number, number] | null {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value.trim());
  if (!m?.[1]) return null;
  const hex =
    m[1].length === 3
      ? m[1]
          .split("")
          .map((c) => c + c)
          .join("")
      : m[1];
  const toLinear = (i: number) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return [toLinear(0), toLinear(2), toLinear(4)];
}

function toLinear(value: string): [number, number, number] {
  const ok = parseOklch(value);
  if (ok) return oklchToLinearSrgb(ok);
  const hex = hexToLinearSrgb(value);
  if (hex) return hex;
  throw new Error(`Ei OKLCH- eikä hex-väri: ${value}`);
}

/** Kontrastisuhde kahden värin (OKLCH tai hex) välillä (1..21). */
export function contrastRatio(fg: string, bg: string): number {
  const lf = relativeLuminance(toLinear(fg));
  const lb = relativeLuminance(toLinear(bg));
  const [hi, lo] = lf > lb ? [lf, lb] : [lb, lf];
  return (hi + 0.05) / (lo + 0.05);
}

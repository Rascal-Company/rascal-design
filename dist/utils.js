// src/lib/utils.ts
import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
var twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "caption",
        "body-sm",
        "body",
        "title-sm",
        "title",
        "headline",
        "display"
      ],
      radius: ["field", "card"],
      shadow: ["flat", "raised", "overlay"],
      ease: ["standard"]
    }
  }
});
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// src/lib/chartGeometry.ts
var fmt = (n) => Number(n.toFixed(4));
function seriesMax(series) {
  let max = 1;
  for (const values of series) for (const v of values) if (v > max) max = v;
  return max;
}
function linePath(values, max) {
  if (!values.length) return "";
  const y = (v) => fmt(1 - Math.max(0, v) / max);
  if (values.length === 1) return `M0,${y(values[0])} L1,${y(values[0])}`;
  const step = 1 / (values.length - 1);
  return values.map((v, i) => `${i === 0 ? "M" : "L"}${fmt(i * step)},${y(v)}`).join(" ");
}
function cumulative(values) {
  let sum = 0;
  return values.map((v) => sum += v);
}
function barRatio(value, max) {
  if (max <= 0) return 0;
  return fmt(Math.min(1, Math.max(0, value / max)));
}

// src/lib/color-contrast.ts
var OKLCH_RE = /^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)\s*(?:\/\s*([\d.]+)(%?))?\s*\)$/;
function parseOklch(value) {
  const m = OKLCH_RE.exec(value.trim());
  if (!m) return null;
  const l = Number(m[1]) / (m[2] === "%" ? 100 : 1);
  const alphaRaw = m[5] === void 0 ? 1 : Number(m[5]);
  const alpha = m[6] === "%" ? alphaRaw / 100 : alphaRaw;
  return { l, c: Number(m[3]), h: Number(m[4]), alpha };
}
function oklchToLinearSrgb({
  l,
  c,
  h
}) {
  const hr = h * Math.PI / 180;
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
  const clamp = (v) => Math.min(1, Math.max(0, v));
  return [clamp(r), clamp(g), clamp(bl)];
}
function relativeLuminance(rgb) {
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}
function hexToLinearSrgb(value) {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value.trim());
  if (!m?.[1]) return null;
  const hex = m[1].length === 3 ? m[1].split("").map((c) => c + c).join("") : m[1];
  const toLinear2 = (i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return [toLinear2(0), toLinear2(2), toLinear2(4)];
}
function toLinear(value) {
  const ok = parseOklch(value);
  if (ok) return oklchToLinearSrgb(ok);
  const hex = hexToLinearSrgb(value);
  if (hex) return hex;
  throw new Error(`Ei OKLCH- eik\xE4 hex-v\xE4ri: ${value}`);
}
function contrastRatio(fg, bg) {
  const lf = relativeLuminance(toLinear(fg));
  const lb = relativeLuminance(toLinear(bg));
  const [hi, lo] = lf > lb ? [lf, lb] : [lb, lf];
  return (hi + 0.05) / (lo + 0.05);
}
export {
  barRatio,
  cn,
  contrastRatio,
  cumulative,
  hexToLinearSrgb,
  linePath,
  oklchToLinearSrgb,
  parseOklch,
  relativeLuminance,
  seriesMax
};

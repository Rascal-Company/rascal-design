import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { contrastRatio } from "../src/lib/color-contrast";

/**
 * Tekstiroolien kontrasti kaikissa tiloissa: oranssi/sininen × vaalea/tumma.
 * Jokainen tekstirooli täyttää WCAG AA:n 4,5:1 pintaansa vasten. Arvot
 * luetaan suoraan theme.css:stä samassa järjestyksessä kuin selain ne
 * soveltaa (perus → aksentti).
 */
const css = readFileSync(join(__dirname, "..", "theme.css"), "utf8").replace(
  /\/\*[\s\S]*?\*\//g,
  "",
);

function block(selector: string): Record<string, string> {
  const esc = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const m = css.match(new RegExp(`(?:^|\\n)${esc}\\s*\\{([\\s\\S]*?)\\n\\}`));
  if (!m?.[1]) throw new Error(`Lohko puuttuu: ${selector}`);
  const out: Record<string, string> = {};
  for (const v of m[1].matchAll(/--([\w-]+):\s*([^;]+);/g)) {
    if (v[1] && v[2]) out[v[1]] = v[2].trim();
  }
  return out;
}

const light = block(":root");
const dark = { ...light, ...block(".dark") };
const MODES: Record<string, Record<string, string>> = {
  "oranssi vaalea": light,
  "oranssi tumma": dark,
  "sininen vaalea": { ...light, ...block('[data-accent="blue"]') },
  "sininen tumma": {
    ...dark,
    ...block(
      '.dark[data-accent="blue"],\n.dark [data-accent="blue"],\n[data-accent="blue"] .dark',
    ),
  },
};

const TEXT_ON_SURFACE: Array<[string, string]> = [
  ["foreground", "background"],
  ["foreground", "card"],
  ["foreground", "muted"],
  ["muted-foreground", "background"],
  ["muted-foreground", "card"],
  ["muted-foreground", "muted"],
  ["primary-strong", "card"],
  ["primary-strong", "primary-subtle"],
  ["success-strong", "card"],
  ["success-strong", "success-subtle"],
  ["warning-strong", "card"],
  ["warning-strong", "warning-subtle"],
  ["destructive-strong", "card"],
  ["destructive-strong", "destructive-subtle"],
  ["info-strong", "card"],
  ["info-strong", "info-subtle"],
  ["destructive-foreground", "destructive"],
  ["primary-foreground", "primary"],
  ["primary-foreground", "primary-hover"],
  ["accent-foreground", "accent"],
  ["nav-active-foreground", "nav-active"],
  ["sidebar-primary-foreground", "sidebar-primary"],
];

describe.each(Object.entries(MODES))("kontrasti: %s", (_mode, vars) => {
  it.each(TEXT_ON_SURFACE)("%s pinnalla %s ≥ 4,5:1", (fg, bg) => {
    const f = vars[fg];
    const b = vars[bg];
    if (!f || !b) throw new Error(`Token puuttuu: --${f ? bg : fg}`);
    expect(contrastRatio(f, b)).toBeGreaterThanOrEqual(4.5);
  });
});

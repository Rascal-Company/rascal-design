import { describe, it, expect } from "vitest";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { analyzeDesignSystem, countSource, main } from "../scripts/check-design-system";

describe("vahti", () => {
  it("laskee rikkomukset", () => {
    const c = countSource(
      '<button style={{ color: "#fff" }} className="text-gray-500 text-[13px] bg-gradient-to-r backdrop-blur" />',
    );
    expect(c).toEqual({
      hex: 1,
      shade: 1,
      textPx: 1,
      rawButton: 1,
      inlineStyle: 1,
      gradient: 1,
      glass: 1,
    });
  });

  it("ohittaa ui-kansion ja speccit, lukee myös jsx:n, kaatuu kasvusta", () => {
    const root = mkdtempSync(join(tmpdir(), "rd-check-"));
    mkdirSync(join(root, "src/components/ui"), { recursive: true });
    writeFileSync(join(root, "src/a.jsx"), '<div className="text-gray-500" />');
    writeFileSync(join(root, "src/a.spec.tsx"), '<div className="text-gray-500" />');
    writeFileSync(join(root, "src/components/ui/b.tsx"), "<button />");
    expect(analyzeDesignSystem({ root }).totals.shade).toBe(1);
    expect(analyzeDesignSystem({ root }).totals.rawButton).toBe(0);

    const cwd = process.cwd();
    process.chdir(root);
    try {
      expect(main(["--update"])).toBe(0);
      expect(main([])).toBe(0);
      writeFileSync(join(root, "src/c.tsx"), '<p className="bg-red-50" />');
      expect(main([])).toBe(1);
    } finally {
      process.chdir(cwd);
    }
  });
});

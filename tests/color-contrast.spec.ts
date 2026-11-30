import { describe, it, expect } from "vitest";
import { contrastRatio, parseOklch } from "../src/lib/color-contrast";

describe("parseOklch", () => {
  it("lukee luvut ja alfan", () => {
    expect(parseOklch("oklch(0.52 0.135 44)")).toEqual({
      l: 0.52,
      c: 0.135,
      h: 44,
      alpha: 1,
    });
    expect(parseOklch("oklch(52% 0.1 10 / 50%)")?.alpha).toBe(0.5);
    expect(parseOklch("oklch(52% 0.1 10)")?.l).toBeCloseTo(0.52);
  });

  it("palauttaa null muulle kuin OKLCH-arvolle", () => {
    expect(parseOklch("#ffffff")).toBeNull();
    expect(parseOklch("var(--primary)")).toBeNull();
  });
});

describe("contrastRatio", () => {
  it("musta valkoista vasten on 21:1", () => {
    expect(contrastRatio("oklch(0 0 0)", "oklch(1 0 0)")).toBeCloseTo(21, 0);
  });

  it("sama väri on 1:1 ja järjestys ei vaikuta", () => {
    expect(contrastRatio("oklch(0.6 0.1 40)", "oklch(0.6 0.1 40)")).toBeCloseTo(
      1,
    );
    const a = contrastRatio("oklch(0.3 0 0)", "oklch(0.9 0 0)");
    const b = contrastRatio("oklch(0.9 0 0)", "oklch(0.3 0 0)");
    expect(a).toBeCloseTo(b);
  });

  it("hyväksyy hex-arvot ja ne vastaavat OKLCH-arvoja", () => {
    expect(contrastRatio("#000", "#ffffff")).toBeCloseTo(21, 0);
    expect(contrastRatio("#000000", "oklch(1 0 0)")).toBeCloseTo(21, 0);
    // WCAG-viitearvo: #767676 valkoisella on 4,54:1.
    expect(contrastRatio("#767676", "#fff")).toBeCloseTo(4.54, 1);
  });

  it("heittää virheen tuntemattomalle arvolle", () => {
    expect(() => contrastRatio("var(--x)", "oklch(1 0 0)")).toThrow();
  });
});

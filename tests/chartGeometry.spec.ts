import { describe, it, expect } from "vitest";
import { barRatio, cumulative, linePath, seriesMax } from "../src/lib/chartGeometry";

describe("chartGeometry", () => {
  it("seriesMax on vähintään 1", () => {
    expect(seriesMax([])).toBe(1);
    expect(seriesMax([[0, 0]])).toBe(1);
    expect(seriesMax([[2, 5], [9]])).toBe(9);
  });

  it("linePath jakaa pisteet tasavälein ja kääntää y:n", () => {
    expect(linePath([0, 5, 10], 10)).toBe("M0,1 L0.5,0.5 L1,0");
    expect(linePath([4], 8)).toBe("M0,0.5 L1,0.5");
    expect(linePath([], 8)).toBe("");
    expect(linePath([-3, 3], 3)).toBe("M0,1 L1,0");
  });

  it("cumulative laskee juoksevan summan", () => {
    expect(cumulative([1, 0, 2, 3])).toEqual([1, 1, 3, 6]);
  });

  it("barRatio rajautuu välille 0..1", () => {
    expect(barRatio(5, 10)).toBe(0.5);
    expect(barRatio(20, 10)).toBe(1);
    expect(barRatio(-1, 10)).toBe(0);
    expect(barRatio(1, 0)).toBe(0);
  });
});

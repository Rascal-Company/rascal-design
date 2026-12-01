import { describe, it, expect } from "vitest";
import { roleForPx, transform } from "../scripts/codemod-text-scale";

describe("roleForPx", () => {
  it.each([
    [7, "caption"],
    [8, "caption"],
    [9, "caption"],
    [10, "caption"],
    [10.5, "caption"],
    [11, "caption"],
    [12, "body-sm"],
    [12.5, "body-sm"],
    [13, "body-sm"],
    [14, "body-sm"],
    [15, "body"],
    [16, "body"],
    [17, "title-sm"],
    [22, "title"],
    [24, "title"],
    [26, "headline"],
    [30, "headline"],
    [42, "display"],
  ])("%spx -> %s", (px, role) => {
    expect(roleForPx(px)).toBe(role);
  });
});

describe("transform", () => {
  it("vaihtaa luokat ja säilyttää muuntimet ja rivivälin", () => {
    const { out, count } = transform(
      'className="sm:text-[13px] text-[10px]/4 hover:text-[15px] font-medium"',
    );
    expect(out).toBe(
      'className="sm:text-body-sm text-caption/4 hover:text-body font-medium"',
    );
    expect(count).toBe(3);
  });

  it("ei koske muihin arvoihin eikä ole jo vaihdettuun", () => {
    const src = "text-[1.1rem] text-caption leading-[11px] max-text-[11px]";
    expect(transform(src)).toEqual({ out: src, count: 0 });
  });
});

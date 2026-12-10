import * as React from "react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import {
  PAGE_WIDTH_CLASS,
  PageContainer,
  type PageWidth,
} from "../src/ui/page-container";

const theme = readFileSync(join(__dirname, "..", "theme.css"), "utf8");

/** Token `--container-<name>` theme.css:stä pikseleinä (1rem = 16 px). */
function tokenPx(name: string): number | null {
  const match = theme.match(new RegExp(`--container-${name}:\\s*([\\d.]+)rem;`));
  return match ? Number(match[1]) * 16 : null;
}

describe("PageContainer", () => {
  it("on oletuksena 1280 px leveä ja keskellä", () => {
    const { container } = render(<PageContainer>sisältö</PageContainer>);
    const el = container.firstElementChild;
    expect(el).toHaveAttribute("data-slot", "page-container");
    expect(el).toHaveAttribute("data-width", "default");
    expect(el).toHaveClass("mx-auto", "w-full", "max-w-page");
  });

  it.each(Object.entries(PAGE_WIDTH_CLASS) as [PageWidth, string][])(
    "leveys %s käyttää luokkaa %s",
    (width, className) => {
      const { container } = render(<PageContainer width={width} />);
      expect(container.firstElementChild).toHaveClass(className);
    },
  );

  it("yhdistää oman luokan ja välittää refin", () => {
    const ref = React.createRef<HTMLDivElement>();
    const { container } = render(<PageContainer ref={ref} className="space-y-6" />);
    expect(container.firstElementChild).toHaveClass("space-y-6", "max-w-page");
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});

// Luokka max-w-page-* syntyy vain, jos theme.css määrittelee tokenin: puuttuva
// token jättäisi sisällön hiljaa koko ikkunan levyiseksi.
describe("sivun leveyden tokenit", () => {
  it.each([
    ["page-narrow", 768],
    ["page-compact", 1152],
    ["page", 1280],
    ["page-wide", 1440],
    ["page-full", 1700],
  ])("--container-%s on %i px", (name, px) => {
    expect(tokenPx(name)).toBe(px);
  });

  it("jokaisella leveydellä on token", () => {
    for (const className of Object.values(PAGE_WIDTH_CLASS)) {
      expect(tokenPx(className.replace("max-w-", ""))).not.toBeNull();
    }
  });
});

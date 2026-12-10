import * as React from "react";
import { cn } from "../lib/utils";

/**
 * PageContainer: sivun sisällön leveys ja keskitys. Leveällä näytöllä
 * sisältö pysyy keskellä eikä veny koko ikkunan levyiseksi.
 *
 * Viisi leveyttä, jotka kattavat Rascal AI:n ja CRM:n sivut (tokenit
 * `--container-page-*` theme.css:ssä, luokat `max-w-page-*`):
 * - `narrow` 768 px: lomakkeet ja luettava teksti
 * - `compact` 1152 px: tavallinen sivu Rascal AI:ssa
 * - `default` 1280 px: CRM:n sivut ja yleisnäkymä, Rascal AI:n analytiikka
 * - `wide` 1440 px: Rascal AI:n dashboard
 * - `full` 1700 px: sisällön työtilat (julkaisut, blogi, brändi)
 *
 *   <PageContainer>
 *     <PageHeader label="Asiakkaat" title="6 yritystä ja 10 kontaktia." />
 *     …
 *   </PageContainer>
 *
 * Sivun reunus (padding) on sovelluksen kehyksen, ei tämän.
 */
export type PageWidth = "narrow" | "compact" | "default" | "wide" | "full";

export const PAGE_WIDTH_CLASS: Record<PageWidth, string> = {
  narrow: "max-w-page-narrow",
  compact: "max-w-page-compact",
  default: "max-w-page",
  wide: "max-w-page-wide",
  full: "max-w-page-full",
};

export interface PageContainerProps extends React.ComponentProps<"div"> {
  /** Sisällön enimmäisleveys. Oletus 1280 px. */
  width?: PageWidth;
}

export const PageContainer = React.forwardRef<HTMLDivElement, PageContainerProps>(
  function PageContainer({ width = "default", className, ...props }, ref) {
    return (
      <div
        ref={ref}
        data-slot="page-container"
        data-width={width}
        className={cn("mx-auto w-full", PAGE_WIDTH_CLASS[width], className)}
        {...props}
      />
    );
  },
);

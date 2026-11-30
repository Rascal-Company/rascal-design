import * as React from "react";
import { cn } from "../lib/utils";

/**
 * BigNumber (Suunta D): iso luku Geist Monolla, tasaleveät numerot, ja
 * perässä "/ tavoite" himmeänä. Yksikkö pienellä luvun jälkeen.
 *
 *   <BigNumber value="6" of="12" unit="julkaisua" />
 */
export interface BigNumberProps extends React.ComponentProps<"span"> {
  value: React.ReactNode;
  /** Tavoite tai kokonaismäärä; näkyy muodossa "/ 12". */
  of?: React.ReactNode;
  unit?: React.ReactNode;
  /** md = laatat (28 px), lg = sivun päänumero (40 px), sm = rivit (20 px). */
  size?: "sm" | "md" | "lg";
}

const SIZE: Record<NonNullable<BigNumberProps["size"]>, string> = {
  sm: "text-title",
  md: "text-headline",
  lg: "text-display",
};

export function BigNumber({
  value,
  of,
  unit,
  size = "md",
  className,
  ...props
}: BigNumberProps) {
  return (
    <span
      data-slot="big-number"
      className={cn(
        "inline-flex flex-wrap items-baseline gap-x-1.5",
        className,
      )}
      {...props}
    >
      <span className={cn("numeric font-semibold text-foreground", SIZE[size])}>
        {value}
      </span>
      {of !== undefined && of !== null && (
        <span
          className={cn(
            "numeric text-muted-foreground",
            size === "lg" ? "text-title" : "text-body",
          )}
        >
          / {of}
        </span>
      )}
      {unit && (
        <span className="text-body-sm text-muted-foreground">{unit}</span>
      )}
    </span>
  );
}

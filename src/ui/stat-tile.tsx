import * as React from "react";
import { cn } from "../lib/utils";
import { BigNumber } from "./big-number";
import { TrendLabel, type TrendDirection, type TrendTone } from "./trend-label";

/**
 * StatTile (tyylikirjasto, Suunta D): yksi luku yksikön ja vertailun kanssa.
 * Luku on Geist Monolla ja perässä "/ tavoite" himmeänä. Trendi on aina
 * nuoli ja sana (TrendLabel).
 */
export type { TrendDirection };

export interface StatTileProps extends React.ComponentProps<"div"> {
  label: React.ReactNode;
  value: React.ReactNode;
  /** Tavoite tai kokonaismäärä luvun perässä: "6 / 12". */
  of?: React.ReactNode;
  unit?: React.ReactNode;
  /** Lisärivi luvun alla, esim. "Tahdissa olisi 7". */
  target?: React.ReactNode;
  trend?: {
    direction: TrendDirection;
    /** Sana tai lause: "Tahdissa", "18 % enemmän kuin lokakuussa". */
    text: React.ReactNode;
    /** Onko suunta hyvä asia. Oletus: up = hyvä, down = huono. */
    positive?: boolean;
    /** Ohittaa positive-päättelyn, esim. "warning" = vähän jäljessä. */
    tone?: TrendTone;
  };
}

export function StatTile({
  label,
  value,
  of,
  unit,
  target,
  trend,
  className,
  ...props
}: StatTileProps) {
  const tone: TrendTone | undefined = trend
    ? (trend.tone ??
      (trend.direction === "flat"
        ? "neutral"
        : (trend.positive ?? trend.direction === "up")
          ? "success"
          : "destructive"))
    : undefined;
  return (
    <div
      data-slot="stat-tile"
      className={cn(
        "flex min-w-0 flex-col gap-1 rounded-card border border-border bg-card px-4 py-3",
        className,
      )}
      {...props}
    >
      <span className="text-body-sm text-muted-foreground">{label}</span>
      <BigNumber value={value} of={of} unit={unit} />
      {target && (
        <span className="text-caption text-muted-foreground">{target}</span>
      )}
      {trend && (
        <TrendLabel direction={trend.direction} tone={tone}>
          {trend.text}
        </TrendLabel>
      )}
    </div>
  );
}

import * as React from "react";
import { cn } from "../lib/utils";

/**
 * TrendLabel (Suunta D): suunta nuolena ja aina sanana. Väri, nuoli ja
 * teksti kertovat saman asian, joten tieto ei ole värin varassa.
 *
 *   <TrendLabel direction="up">Tahdissa</TrendLabel>
 *   <TrendLabel direction="flat" tone="warning">Vähän jäljessä</TrendLabel>
 *   <TrendLabel direction="down">Jäljessä</TrendLabel>
 */
export type TrendDirection = "up" | "flat" | "down";
export type TrendTone = "success" | "warning" | "destructive" | "neutral";

const ARROW: Record<TrendDirection, string> = {
  up: "▲",
  flat: "▬",
  down: "▼",
};

const DEFAULT_TONE: Record<TrendDirection, TrendTone> = {
  up: "success",
  flat: "neutral",
  down: "destructive",
};

const TONE_CLASS: Record<TrendTone, string> = {
  success: "text-success-strong",
  warning: "text-warning-strong",
  destructive: "text-destructive-strong",
  neutral: "text-muted-foreground",
};

export interface TrendLabelProps extends React.ComponentProps<"span"> {
  direction: TrendDirection;
  /** Oletus: up = success, flat = neutral, down = destructive. */
  tone?: TrendTone;
  size?: "sm" | "md";
  /** Sana tai lause, esim. "Tahdissa" tai "18 % enemmän kuin marraskuussa". */
  children: React.ReactNode;
}

export function TrendLabel({
  direction,
  tone,
  size = "sm",
  className,
  children,
  ...props
}: TrendLabelProps) {
  const resolved = tone ?? DEFAULT_TONE[direction];
  return (
    <span
      data-slot="trend-label"
      data-direction={direction}
      data-tone={resolved}
      className={cn(
        "inline-flex items-center gap-1 font-medium",
        size === "sm" ? "text-caption" : "text-body-sm",
        TONE_CLASS[resolved],
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className="text-[0.7em] leading-none">
        {ARROW[direction]}
      </span>
      {children}
    </span>
  );
}

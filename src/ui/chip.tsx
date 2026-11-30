import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../lib/utils";

/**
 * Chip (tyylikirjasto, RAS-1623): tila, teema, sarja tai tapahtuma yhdellä
 * sanalla tai kahdella. Sävy kertoo merkityksen, mutta teksti kertoo sen
 * aina myös, joten tieto ei ole värin varassa.
 *
 * Badge (ui/badge.tsx) on täytetty laskuri- ja korostusmerkki; Chip on
 * rauhallinen, vaalea merkki listoihin ja kortteihin.
 */
export type ChipTone =
  | "neutral"
  | "primary"
  | "success"
  | "warning"
  | "destructive"
  | "info";

const chipVariants = cva(
  "inline-flex w-fit shrink-0 items-center gap-1 whitespace-nowrap rounded-full border font-medium [&>svg]:size-3 [&>svg]:shrink-0",
  {
    variants: {
      tone: {
        neutral: "border-border bg-muted text-foreground",
        primary: "border-transparent bg-primary-subtle text-primary-strong",
        success: "border-transparent bg-success-subtle text-success-strong",
        warning: "border-transparent bg-warning-subtle text-warning-strong",
        destructive:
          "border-transparent bg-destructive-subtle text-destructive-strong",
        info: "border-transparent bg-info-subtle text-info-strong",
      },
      size: {
        sm: "h-5 px-2 text-caption",
        md: "h-6 px-2.5 text-body-sm",
      },
    },
    defaultVariants: { tone: "neutral", size: "sm" },
  },
);

export interface ChipProps extends React.ComponentProps<"span"> {
  tone?: ChipTone;
  size?: "sm" | "md";
  icon?: React.ReactNode;
}

export function Chip({
  tone = "neutral",
  size = "sm",
  icon,
  className,
  children,
  ...props
}: ChipProps) {
  return (
    <span
      data-slot="chip"
      data-tone={tone}
      className={cn(chipVariants({ tone, size }), className)}
      {...props}
    >
      {icon}
      {children}
    </span>
  );
}

export { chipVariants };

import * as React from "react";
import { cn } from "../lib/utils";

/**
 * EmptyState (tyylikirjasto, RAS-1623): tyhjä tila on kehotus. Kertoo mitä
 * tässä näkyy, miksi se on tyhjä ja yhden toiminnon.
 */
export interface EmptyStateProps extends Omit<
  React.ComponentProps<"div">,
  "title"
> {
  icon?: React.ReactNode;
  title: React.ReactNode;
  /** Miksi tyhjä ja mitä seuraavaksi. */
  description?: React.ReactNode;
  /** Yksi toiminto (Button). */
  action?: React.ReactNode;
  density?: "default" | "compact";
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  density = "default",
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      data-slot="empty-state"
      className={cn(
        "flex flex-col items-center gap-2 rounded-card border border-dashed border-border text-center",
        density === "compact" ? "px-4 py-5" : "px-6 py-10",
        className,
      )}
      {...props}
    >
      {icon && (
        <span
          aria-hidden="true"
          className="mb-1 flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground [&>svg]:size-5"
        >
          {icon}
        </span>
      )}
      <p className="m-0 text-body font-semibold text-foreground">{title}</p>
      {description && (
        <p className="m-0 max-w-md text-body-sm text-muted-foreground">
          {description}
        </p>
      )}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

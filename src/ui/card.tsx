import * as React from "react";
import { cn } from "../lib/utils";

/**
 * Card (tyylikirjasto, RAS-1623): tasainen pinta reunaviivalla. Otsikko,
 * yhden rivin selitys, sisältö ja toiminto oikeassa yläkulmassa.
 *
 * Syvyys on tasainen (`shadow-flat`): kortit erottuvat reunalla, eivät
 * varjolla. Varjo kuuluu vain popovereille ja modaaleille.
 */
export interface CardProps extends Omit<
  React.ComponentProps<"section">,
  "title"
> {
  title?: React.ReactNode;
  /** Yksi rivi: mitä tässä näkyy. Pidempi perustelu "Miksi?"-kohdan taakse. */
  description?: React.ReactNode;
  /** Toiminto otsikon oikealla puolella (yleensä Button size="sm"). */
  action?: React.ReactNode;
  /** Otsikkotaso; oletuksena h2. */
  headingLevel?: 2 | 3 | 4;
  /** tiivis = pienempi sisennys listoille ja sivupaneeleille. */
  density?: "default" | "compact";
}

export function Card({
  title,
  description,
  action,
  headingLevel = 2,
  density = "default",
  className,
  children,
  ...props
}: CardProps) {
  const Heading = `h${headingLevel}` as const;
  const headingId = React.useId();
  const hasHeader = title || description || action;
  return (
    <section
      data-slot="card"
      aria-labelledby={title ? headingId : undefined}
      className={cn(
        "flex flex-col rounded-card border border-border bg-card text-card-foreground shadow-flat",
        density === "compact" ? "gap-2 px-4 py-3" : "gap-4 p-4 sm:p-5",
        className,
      )}
      {...props}
    >
      {hasHeader && (
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            {title && (
              <Heading
                id={headingId}
                className="m-0 text-body-sm font-semibold tracking-normal text-foreground sm:text-body"
              >
                {title}
              </Heading>
            )}
            {description && (
              <p className="m-0 text-body-sm text-muted-foreground">
                {description}
              </p>
            )}
          </div>
          {action && (
            <div className="flex shrink-0 items-center gap-2">{action}</div>
          )}
        </div>
      )}
      {children}
    </section>
  );
}

import * as React from "react";
import { cn } from "../lib/utils";

/**
 * StatusLine (tyylikirjasto, RAS-1623): tilanne 1–3 lauseella. "Mitä nyt
 * tapahtuu ja miksi" -kerros. Lause voi avata kohteensa pienellä
 * toiminnolla oikealla.
 */
export interface StatusLineItem {
  key: string;
  icon?: React.ReactNode;
  text: React.ReactNode;
  action?: React.ReactNode;
}

export interface StatusLineProps extends Omit<
  React.ComponentProps<"section">,
  "title"
> {
  title: React.ReactNode;
  /** Yhden rivin selitys. */
  hint?: React.ReactNode;
  items: readonly StatusLineItem[];
  /** Enintään näin monta lausetta näytetään (oletus 3). */
  max?: number;
}

export function StatusLine({
  title,
  hint,
  items,
  max = 3,
  className,
  ...props
}: StatusLineProps) {
  const headingId = React.useId();
  if (!items.length) return null;
  return (
    <section
      data-slot="status-line"
      aria-labelledby={headingId}
      className={cn(
        "rounded-card border border-border bg-card px-4 py-3",
        className,
      )}
      {...props}
    >
      <h3
        id={headingId}
        className="m-0 text-body-sm font-semibold tracking-normal text-foreground"
      >
        {title}
      </h3>
      {hint && (
        <p className="m-0 mb-2 text-caption text-muted-foreground">{hint}</p>
      )}
      <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
        {items.slice(0, max).map((item) => (
          <li key={item.key} className="flex items-start gap-2.5">
            {item.icon && (
              <span
                aria-hidden="true"
                className="mt-0.5 flex shrink-0 text-primary-strong [&>svg]:size-4"
              >
                {item.icon}
              </span>
            )}
            <span className="min-w-0 flex-1 text-body-sm text-foreground">
              {item.text}
            </span>
            {item.action && <span className="shrink-0">{item.action}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}

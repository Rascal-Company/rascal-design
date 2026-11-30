import * as React from "react";
import { cn } from "../lib/utils";

/**
 * ActionCard (tyylikirjasto, RAS-1623): "Mitä minun pitää tehdä?". Yksi asia,
 * syy ja yksi toiminto. Sivun ylin kerros.
 *
 * - `tone="action"`: käyttäjältä odotetaan jotain ("Sinun vuorosi"). Valkoinen
 *   kortti, pehmeä #FFD7BA-reuna ja kohotettu varjo ilman rengasta, ikoni,
 *   otsikko, syy ja yksi ensisijainen painike.
 * - `tone="quiet"`: mitään ei odoteta. Yksi vahvistusrivi ja valinnainen
 *   linkki; ei kilpaile sivun muun sisällön kanssa.
 */
export interface ActionCardProps extends Omit<
  React.ComponentProps<"section">,
  "title"
> {
  tone?: "action" | "quiet";
  icon?: React.ReactNode;
  /** action: otsikko. quiet: koko vahvistuslause. */
  title: React.ReactNode;
  /** Pieni label otsikon yllä, esim. "Sinun vuorosi". Vain action-sävyssä. */
  label?: React.ReactNode;
  /** Syy: miksi juuri tämä ja mitä seuraa. Vain action-sävyssä. */
  description?: React.ReactNode;
  /** Yksi toiminto. action: Button; quiet: linkki tai pieni painike. */
  action?: React.ReactNode;
}

export function ActionCard({
  tone = "action",
  icon,
  title,
  label,
  description,
  action,
  className,
  ...props
}: ActionCardProps) {
  if (tone === "quiet") {
    return (
      <section
        data-slot="action-card"
        data-tone="quiet"
        className={cn(
          "flex flex-wrap items-center gap-x-3 gap-y-1 rounded-field border border-border bg-card px-4 py-2.5",
          className,
        )}
        {...props}
      >
        {icon && (
          <span
            aria-hidden="true"
            className="flex shrink-0 text-muted-foreground [&>svg]:size-4"
          >
            {icon}
          </span>
        )}
        <p className="m-0 min-w-0 flex-1 text-body-sm text-foreground">
          {title}
        </p>
        {action}
      </section>
    );
  }

  return (
    <section
      data-slot="action-card"
      data-tone="action"
      className={cn(
        "flex flex-col gap-3 rounded-card border border-primary-border bg-card p-4 shadow-raised sm:flex-row sm:items-center sm:gap-4 sm:px-5",
        className,
      )}
      {...props}
    >
      {icon && (
        <span
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-primary-strong [&>svg]:size-5"
        >
          {icon}
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        {label && (
          <span className="text-caption font-medium text-primary-strong">
            {label}
          </span>
        )}
        <h2 className="m-0 text-body font-semibold tracking-normal text-foreground">
          {title}
        </h2>
        {description && (
          <p className="m-0 text-body-sm text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      {action && (
        <div className="flex shrink-0 [&>*]:w-full sm:[&>*]:w-auto">
          {action}
        </div>
      )}
    </section>
  );
}

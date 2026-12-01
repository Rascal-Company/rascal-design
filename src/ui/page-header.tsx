import * as React from "react";
import { Search } from "lucide-react";
import { cn } from "../lib/utils";

/**
 * PageHeader (Suunta D): sivun ylin rivi. Pieni label kertoo, missä ollaan
 * ("Strategia · joulukuu"), ja otsikko on LAUSE, joka kertoo tilanteen
 * ("Kaksi julkaisua jäljessä. Kolme karusellia korjaa sen."). Ei koskaan
 * pelkkä sivun nimi.
 *
 * `search` on ⌘K-pillerin paikka (SearchPill), `actions` sivun
 * toiminnoille. Sivulla on enintään yksi oranssi (primary) toiminto.
 */
export interface PageHeaderProps extends Omit<
  React.ComponentProps<"header">,
  "title"
> {
  /** Missä ollaan, esim. "Etusivu" tai "Strategia · joulukuu". */
  label: React.ReactNode;
  /** Lause, joka kertoo tilanteen. */
  title: React.ReactNode;
  /** Valinnainen yksi rivi otsikon alla. */
  description?: React.ReactNode;
  /** Painikkeet oikealla (enintään yksi primary). */
  actions?: React.ReactNode;
  /** ⌘K-hakupilleri (SearchPill). */
  search?: React.ReactNode;
}

export function PageHeader({
  label,
  title,
  description,
  actions,
  search,
  className,
  ...props
}: PageHeaderProps) {
  return (
    <header
      data-slot="page-header"
      className={cn("flex flex-col gap-3", className)}
      {...props}
    >
      {(search || actions) && (
        <div className="flex flex-wrap items-center justify-between gap-3 sm:order-none">
          <span className="text-body-sm font-medium text-muted-foreground">
            {label}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {search}
            {actions}
          </div>
        </div>
      )}
      {!search && !actions && (
        <span className="text-body-sm font-medium text-muted-foreground">
          {label}
        </span>
      )}
      <div className="flex flex-col gap-1">
        <h1 className="m-0 max-w-4xl text-title font-semibold tracking-tight text-foreground sm:text-headline">
          {title}
        </h1>
        {description && (
          <p className="m-0 max-w-3xl text-body text-muted-foreground">
            {description}
          </p>
        )}
      </div>
    </header>
  );
}

export interface SearchPillProps extends Omit<
  React.ComponentProps<"button">,
  "children"
> {
  /** Näkyvä teksti; oletus "Hae". */
  label?: string;
  /** Pikanäppäimen merkintä; oletus "⌘K". */
  shortcut?: string;
}

/** ⌘K-hakupilleri PageHeaderin `search`-paikkaan. Avaa haun onClickillä. */
export function SearchPill({
  label = "Hae",
  shortcut = "⌘K",
  className,
  ...props
}: SearchPillProps) {
  return (
    <button
      type="button"
      data-slot="button"
      aria-keyshortcuts="Meta+K Control+K"
      className={cn(
        "inline-flex h-8 cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-3 text-body-sm text-muted-foreground",
        "transition-colors duration-150 ease-standard hover:text-foreground",
        "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
        className,
      )}
      {...props}
    >
      <Search aria-hidden="true" className="size-4" />
      <span>{label}</span>
      <kbd className="numeric rounded-sm border border-border bg-muted px-1 text-caption text-muted-foreground">
        {shortcut}
      </kbd>
    </button>
  );
}

import * as React from "react";
import { useRascalLink } from "./link";
import { cn } from "../lib/utils";

/**
 * ListRow (tyylikirjasto): yksi rivi listassa. Otsikko, kuvaus, merkit
 * (Chip) ja toiminto. Kaksi kokoa: tavallinen ja tiivis.
 *
 * Rivi on oletuksena <li>; käytä listan <ul className="m-0 list-none p-0">
 * sisällä. `as="div"`, kun rivi ei ole listassa.
 *
 * Napsautettava rivi: anna `onSelect` (rivin sisältö on <button>) tai
 * `href` (sovelluksen linkki, ks. RascalLinkProvider). `action` pysyy erillisenä painikkeena
 * rivin oikealla puolella, joten interaktiivisia elementtejä ei sisäkkäistetä.
 */
export interface ListRowProps extends Omit<
  React.HTMLAttributes<HTMLElement>,
  "title" | "onSelect"
> {
  as?: "li" | "div";
  leading?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Merkit (Chip) otsikon perässä. */
  meta?: React.ReactNode;
  /** Toiminto oikealla (Button size="sm" tai xs). */
  action?: React.ReactNode;
  /** Arvo oikealla ennen toimintoa, esim. BigNumber size="sm" tai päivä. */
  trailing?: React.ReactNode;
  density?: "default" | "compact";
  /** Katkaise otsikko yhdelle riville. */
  truncate?: boolean;
  /** Tekee rivistä painikkeen. */
  onSelect?: () => void;
  /** Tekee rivistä linkin (RascalLinkProvider). */
  href?: string;
  /** Valittu rivi (napsautettavalla rivillä aria-current). */
  selected?: boolean;
}

export function ListRow({
  as: Comp = "li",
  leading,
  title,
  description,
  meta,
  action,
  trailing,
  density = "default",
  truncate = true,
  onSelect,
  href,
  selected,
  className,
  ...props
}: ListRowProps) {
  const Link = useRascalLink();
  const interactive = Boolean(onSelect || href);
  const body = (
    <>
      {leading && (
        <span
          aria-hidden="true"
          className="flex shrink-0 self-start pt-0.5 text-primary-strong [&>svg]:size-4"
        >
          {leading}
        </span>
      )}
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
          <span
            className={cn(
              "min-w-0 text-body-sm font-medium text-foreground",
              truncate && "truncate",
            )}
          >
            {title}
          </span>
          {meta}
        </span>
        {description && (
          <span
            className={cn(
              "text-muted-foreground",
              density === "compact" ? "text-caption" : "text-body-sm",
            )}
          >
            {description}
          </span>
        )}
      </span>
      {trailing && <span className="shrink-0 text-body-sm">{trailing}</span>}
    </>
  );

  const pad = density === "compact" ? "gap-2.5 py-1" : "gap-3 py-2.5";
  const hit = cn(
    "flex min-w-0 flex-1 items-center rounded-field border-0 bg-transparent px-2 text-left text-foreground no-underline",
    "transition-colors duration-150 ease-standard hover:bg-muted",
    "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
    selected && "bg-muted",
    pad,
  );

  return (
    <Comp
      data-slot="list-row"
      data-density={density}
      data-interactive={interactive || undefined}
      className={cn(
        "flex min-w-0 items-center",
        interactive ? "gap-1.5" : pad,
        className,
      )}
      {...props}
    >
      {href ? (
        <Link
          href={href}
          className={hit}
          aria-current={selected ? "true" : undefined}
        >
          {body}
        </Link>
      ) : onSelect ? (
        <button
          type="button"
          data-slot="button"
          onClick={onSelect}
          className={cn(hit, "cursor-pointer")}
          aria-current={selected ? "true" : undefined}
        >
          {body}
        </button>
      ) : (
        body
      )}
      {action && (
        <span className="flex shrink-0 items-center gap-1.5">{action}</span>
      )}
    </Comp>
  );
}

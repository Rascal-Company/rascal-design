import * as React from "react";
import { useRascalLink, type RascalLinkProps } from "./link";
import { cn } from "../lib/utils";

/**
 * SelectableTile (Suunta D): napsautettava korttipinta. Mittarilaatat,
 * valittavat vaihtoehdot, aikajanan klipit ja korttiruudukot, joissa koko
 * kortti on yksi toiminto. Pinnan sisällä ei saa olla muita painikkeita
 * tai linkkejä; jos tarvitset niitä, käytä Cardia ja Buttonia.
 *
 * - `onClick` -> <button type="button">
 * - `href` -> sovelluksen linkki (RascalLinkProvider, oletus <a>)
 * - `selected` (boolean) -> aria-pressed ja valinnan tyyli: tumma reuna ja
 *   kohotettu varjo (Suunta D: valinta on neutraali, oranssi vain
 *   ensisijaiselle toiminnolle). Jätä pois, kun
 *   pinta ei ole valinta vaan siirtyminen.
 */
type Common = {
  selected?: boolean;
  density?: "default" | "compact";
  className?: string;
  children: React.ReactNode;
  "aria-label"?: string;
};

export type SelectableTileProps = Common &
  (
    | ({ href: string; onClick?: never } & Omit<
        RascalLinkProps,
        "href" | "className" | "children"
      >)
    | ({
        href?: never;
        onClick: React.MouseEventHandler<HTMLButtonElement>;
      } & Omit<
        React.ComponentProps<"button">,
        "className" | "children" | "onClick" | "type"
      >)
  );

export function tileClass(
  selected: boolean | undefined,
  density: "default" | "compact" = "default",
): string {
  return cn(
    "group/tile flex min-w-0 cursor-pointer flex-col rounded-card border bg-card text-left text-foreground",
    "transition-[border-color,box-shadow,background-color] duration-150 ease-standard",
    "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
    "disabled:pointer-events-none disabled:opacity-50",
    density === "compact" ? "gap-1.5 p-3" : "gap-2.5 p-4",
    selected
      ? "border-foreground shadow-raised"
      : "border-border hover:border-foreground/20 hover:shadow-raised",
  );
}

export function SelectableTile(props: SelectableTileProps) {
  const Link = useRascalLink();
  if (props.href !== undefined) {
    const { href, selected, density, className, children, ...rest } = props;
    return (
      <Link
        href={href}
        data-slot="selectable-tile"
        data-selected={selected || undefined}
        className={cn(tileClass(selected, density), "no-underline", className)}
        {...rest}
      >
        {children}
      </Link>
    );
  }
  const { selected, density, className, children, onClick, ...rest } = props;
  return (
    <button
      type="button"
      data-slot="button"
      data-tile=""
      aria-pressed={selected}
      onClick={onClick}
      className={cn(tileClass(selected, density), className)}
      {...rest}
    >
      {children}
    </button>
  );
}

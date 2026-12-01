import * as React from "react";
import { cva } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { Slot } from "radix-ui";

import { cn } from "../lib/utils";

/**
 * Rascalin ainoa painike (tyylikirjasto, RAS-1623).
 *
 * Variantit: primary, secondary, ghost, destructive, link.
 * Koot: sm, md, icon (ja tiiviit apukoot xs, lg, icon-xs, icon-sm, icon-lg).
 * `loading` näyttää pyörivän ikonin, estää painalluksen ja asettaa
 * aria-busy:n. Pelkän ikonin painike (`size="icon*"`) vaatii tyypin tasolla
 * `aria-label`- tai `aria-labelledby`-attribuutin.
 *
 * Vanhat nimet toimivat edelleen, jotta mikään kutsu ei hajoa:
 *   default/accent -> primary, outline -> secondary, danger/error ->
 *   destructive, empty -> ghost, success -> oma vihreä täyttö;
 *   koot default -> md, small -> sm, xl -> lg.
 * Uusi koodi käyttää vain kanonisia nimiä.
 *
 * `data-slot="button"` vapauttaa painikkeen index.css:n globaalista
 * `button`-säännöstä, joten tämän tiedoston luokat ovat ainoa ulkoasun lähde.
 */

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "destructive"
  | "link";

/** @deprecated Käytä kanonisia variantteja (ButtonVariant). */
export type LegacyButtonVariant =
  | "default"
  | "outline"
  | "success"
  | "danger"
  | "error"
  | "accent"
  | "empty";

type IconSize = "icon" | "icon-xs" | "icon-sm" | "icon-lg";
type TextSize = "sm" | "md" | "xs" | "lg";
/** @deprecated */
type LegacySize = "default" | "small" | "xl";
export type ButtonSize = TextSize | IconSize | LegacySize;

const VARIANT_ALIAS: Record<LegacyButtonVariant, ButtonVariant | "success"> = {
  default: "primary",
  accent: "primary",
  outline: "secondary",
  danger: "destructive",
  error: "destructive",
  empty: "ghost",
  success: "success",
};

const SIZE_ALIAS: Record<LegacySize, TextSize> = {
  default: "md",
  small: "sm",
  xl: "lg",
};

const buttonVariants = cva(
  [
    "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap",
    "rounded-field border border-transparent font-medium text-body-sm",
    "transition-[color,background-color,border-color,box-shadow,opacity] duration-150 ease-standard",
    "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
    "disabled:pointer-events-none disabled:opacity-50 aria-busy:cursor-progress",
    "aria-invalid:border-destructive aria-invalid:ring-destructive/20",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ].join(" "),
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-primary-hover",
        secondary:
          "border-border bg-card text-foreground shadow-xs hover:bg-muted",
        ghost: "text-foreground hover:bg-muted",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive-strong focus-visible:ring-destructive/30",
        link: "h-auto px-0 text-primary-strong underline-offset-4 hover:underline",
        success:
          "bg-success-strong text-card hover:bg-success-strong/90 focus-visible:ring-success/30",
      },
      size: {
        xs: "h-6 gap-1 px-2 text-caption [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 px-3 has-[>svg]:px-2.5",
        md: "h-9 px-4 has-[>svg]:px-3",
        lg: "h-10 px-6 text-body has-[>svg]:px-4",
        icon: "size-9",
        "icon-xs": "size-6 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

type BaseProps = Omit<React.ComponentProps<"button">, "aria-label"> & {
  variant?: ButtonVariant | LegacyButtonVariant;
  asChild?: boolean;
  /** Näyttää latausikonin ja estää painalluksen. */
  loading?: boolean;
  /** Täysi leveys puhelimella, automaattinen leveys sm:stä ylöspäin. */
  fullWidthMobile?: boolean;
};

/** Pelkän ikonin painikkeella on aina nimi ruudunlukijalle. */
type IconOnlyProps =
  | { size: IconSize; "aria-label": string; "aria-labelledby"?: string }
  | { size: IconSize; "aria-label"?: string; "aria-labelledby": string };

type TextProps = {
  size?: TextSize | LegacySize;
  "aria-label"?: string;
};

export type ButtonProps = BaseProps & (IconOnlyProps | TextProps);

/** Painike tekstillä: ei unionia, joten käy kääreiden pohjaksi (Omit, Pick). */
export type TextButtonProps = BaseProps & TextProps;
export type ButtonTextSize = TextSize | LegacySize;

function resolveVariant(
  variant: ButtonVariant | LegacyButtonVariant | undefined,
): ButtonVariant | "success" {
  if (!variant) return "primary";
  if (variant in VARIANT_ALIAS) {
    return VARIANT_ALIAS[variant as LegacyButtonVariant];
  }
  return variant as ButtonVariant;
}

function resolveSize(size: ButtonSize | undefined): TextSize | IconSize {
  if (!size) return "md";
  if (size in SIZE_ALIAS) return SIZE_ALIAS[size as LegacySize];
  return size as TextSize | IconSize;
}

function stopActivation(event: React.MouseEvent) {
  event.preventDefault();
  event.stopPropagation();
}

// React 18: ref välitetään forwardRefillä (react-hook-form register(), Radix asChild).
const Button = React.forwardRef<
  HTMLButtonElement,
  ButtonProps
>(function Button({
  className,
  variant,
  size,
  asChild = false,
  loading = false,
  fullWidthMobile = false,
  disabled,
  children,
  ...props
}, ref) {
  const resolvedVariant = resolveVariant(variant);
  const resolvedSize = resolveSize(size);
  const iconOnly = resolvedSize.startsWith("icon");
  const Comp = asChild ? Slot.Root : "button";
  // asChild-lapsi (esim. linkki) ei tunne disabled-attribuuttia, eikä
  // aria-disabled estä aktivointia. Kaappausvaiheen käsittelijä pysäyttää
  // napsautuksen ennen lapsen omaa onClickiä ja estää navigoinnin. Enter
  // laukaisee saman click-tapahtuman, joten näppäimistö estyy samalla.
  const blockActivation = asChild && (disabled || loading);

  return (
    <Comp
      ref={ref}
      data-slot="button"
      data-variant={resolvedVariant}
      data-size={resolvedSize}
      disabled={asChild ? undefined : disabled || loading}
      aria-busy={loading || undefined}
      aria-disabled={blockActivation ? true : undefined}
      className={cn(
        buttonVariants({ variant: resolvedVariant, size: resolvedSize }),
        fullWidthMobile && "w-full sm:w-auto",
        className,
      )}
      {...props}
      onClickCapture={blockActivation ? stopActivation : props.onClickCapture}
    >
      {asChild ? (
        children
      ) : loading && iconOnly ? (
        <Loader2 className="animate-spin" aria-hidden="true" />
      ) : (
        <>
          {loading && <Loader2 className="animate-spin" aria-hidden="true" />}
          {children}
        </>
      )}
    </Comp>
  );
});

export { Button, buttonVariants };

"use client";

// src/lib/utils.ts
import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
var twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "caption",
        "body-sm",
        "body",
        "title-sm",
        "title",
        "headline",
        "display"
      ],
      radius: ["field", "card"],
      shadow: ["flat", "raised", "overlay"],
      ease: ["standard"]
    }
  }
});
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// src/lib/chartGeometry.ts
var fmt = (n) => Number(n.toFixed(4));
function seriesMax(series) {
  let max = 1;
  for (const values of series) for (const v of values) if (v > max) max = v;
  return max;
}
function linePath(values, max) {
  if (!values.length) return "";
  const y = (v) => fmt(1 - Math.max(0, v) / max);
  if (values.length === 1) return `M0,${y(values[0])} L1,${y(values[0])}`;
  const step = 1 / (values.length - 1);
  return values.map((v, i) => `${i === 0 ? "M" : "L"}${fmt(i * step)},${y(v)}`).join(" ");
}
function cumulative(values) {
  let sum = 0;
  return values.map((v) => sum += v);
}
function barRatio(value, max) {
  if (max <= 0) return 0;
  return fmt(Math.min(1, Math.max(0, value / max)));
}

// src/lib/color-contrast.ts
var OKLCH_RE = /^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)\s*(?:\/\s*([\d.]+)(%?))?\s*\)$/;
function parseOklch(value) {
  const m = OKLCH_RE.exec(value.trim());
  if (!m) return null;
  const l = Number(m[1]) / (m[2] === "%" ? 100 : 1);
  const alphaRaw = m[5] === void 0 ? 1 : Number(m[5]);
  const alpha = m[6] === "%" ? alphaRaw / 100 : alphaRaw;
  return { l, c: Number(m[3]), h: Number(m[4]), alpha };
}
function oklchToLinearSrgb({
  l,
  c,
  h
}) {
  const hr = h * Math.PI / 180;
  const a = c * Math.cos(hr);
  const b = c * Math.sin(hr);
  const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = l - 0.0894841775 * a - 1.291485548 * b;
  const L = l_ ** 3;
  const M = m_ ** 3;
  const S = s_ ** 3;
  const r = 4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S;
  const g = -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S;
  const bl = -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S;
  const clamp = (v) => Math.min(1, Math.max(0, v));
  return [clamp(r), clamp(g), clamp(bl)];
}
function relativeLuminance(rgb) {
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}
function hexToLinearSrgb(value) {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value.trim());
  if (!m?.[1]) return null;
  const hex = m[1].length === 3 ? m[1].split("").map((c) => c + c).join("") : m[1];
  const toLinear2 = (i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return [toLinear2(0), toLinear2(2), toLinear2(4)];
}
function toLinear(value) {
  const ok = parseOklch(value);
  if (ok) return oklchToLinearSrgb(ok);
  const hex = hexToLinearSrgb(value);
  if (hex) return hex;
  throw new Error(`Ei OKLCH- eik\xE4 hex-v\xE4ri: ${value}`);
}
function contrastRatio(fg, bg) {
  const lf = relativeLuminance(toLinear(fg));
  const lb = relativeLuminance(toLinear(bg));
  const [hi, lo] = lf > lb ? [lf, lb] : [lb, lf];
  return (hi + 0.05) / (lo + 0.05);
}

// src/ui/link.tsx
import * as React from "react";
import { jsx } from "react/jsx-runtime";
var LinkContext = React.createContext("a");
function RascalLinkProvider({
  component,
  children
}) {
  return /* @__PURE__ */ jsx(LinkContext.Provider, { value: component, children });
}
function useRascalLink() {
  return React.useContext(LinkContext);
}

// src/ui/action-card.tsx
import { jsx as jsx2, jsxs } from "react/jsx-runtime";
function ActionCard({
  tone = "action",
  icon,
  title,
  label,
  description,
  action,
  className,
  ...props
}) {
  if (tone === "quiet") {
    return /* @__PURE__ */ jsxs(
      "section",
      {
        "data-slot": "action-card",
        "data-tone": "quiet",
        className: cn(
          "flex flex-wrap items-center gap-x-3 gap-y-1 rounded-field border border-border bg-card px-4 py-2.5",
          className
        ),
        ...props,
        children: [
          icon && /* @__PURE__ */ jsx2(
            "span",
            {
              "aria-hidden": "true",
              className: "flex shrink-0 text-muted-foreground [&>svg]:size-4",
              children: icon
            }
          ),
          /* @__PURE__ */ jsx2("p", { className: "m-0 min-w-0 flex-1 text-body-sm text-foreground", children: title }),
          action
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxs(
    "section",
    {
      "data-slot": "action-card",
      "data-tone": "action",
      className: cn(
        "flex flex-col gap-3 rounded-card border border-primary-border bg-card p-4 shadow-raised sm:flex-row sm:items-center sm:gap-4 sm:px-5",
        className
      ),
      ...props,
      children: [
        icon && /* @__PURE__ */ jsx2(
          "span",
          {
            "aria-hidden": "true",
            className: "flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-primary-strong [&>svg]:size-5",
            children: icon
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "flex min-w-0 flex-1 flex-col gap-0.5", children: [
          label && /* @__PURE__ */ jsx2("span", { className: "text-caption font-medium text-primary-strong", children: label }),
          /* @__PURE__ */ jsx2("h2", { className: "m-0 text-body font-semibold tracking-normal text-foreground", children: title }),
          description && /* @__PURE__ */ jsx2("p", { className: "m-0 text-body-sm text-muted-foreground", children: description })
        ] }),
        action && /* @__PURE__ */ jsx2("div", { className: "flex shrink-0 [&>*]:w-full sm:[&>*]:w-auto", children: action })
      ]
    }
  );
}

// src/ui/alert-dialog.tsx
import * as React3 from "react";
import { AlertDialog as AlertDialogPrimitive } from "radix-ui";

// src/ui/button.tsx
import * as React2 from "react";
import { cva } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { Slot } from "radix-ui";
import { Fragment, jsx as jsx3, jsxs as jsxs2 } from "react/jsx-runtime";
var VARIANT_ALIAS = {
  default: "primary",
  accent: "primary",
  outline: "secondary",
  danger: "destructive",
  error: "destructive",
  empty: "ghost",
  success: "success"
};
var SIZE_ALIAS = {
  default: "md",
  small: "sm",
  xl: "lg"
};
var buttonVariants = cva(
  [
    "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap",
    "rounded-field border border-transparent font-medium text-body-sm",
    "transition-[color,background-color,border-color,box-shadow,opacity] duration-150 ease-standard",
    // Fokusrengas tulee theme.css:n base-kerroksesta (2 px, --ring, ≥ 3:1).
    "disabled:pointer-events-none disabled:opacity-50 aria-busy:cursor-progress",
    "aria-invalid:border-destructive aria-invalid:ring-destructive/20",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
  ].join(" "),
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-primary-hover",
        secondary: "border-border bg-card text-foreground shadow-xs hover:bg-muted",
        ghost: "text-foreground hover:bg-muted",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive-strong",
        link: "h-auto px-0 text-primary-strong underline-offset-4 hover:underline",
        success: "bg-success-strong text-card hover:bg-success-strong/90"
      },
      size: {
        xs: "h-6 gap-1 px-2 text-caption [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 px-3 has-[>svg]:px-2.5",
        md: "h-9 px-4 has-[>svg]:px-3",
        lg: "h-10 px-6 text-body has-[>svg]:px-4",
        icon: "size-9",
        "icon-xs": "size-6 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-10"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "md"
    }
  }
);
function resolveVariant(variant) {
  if (!variant) return "primary";
  if (variant in VARIANT_ALIAS) {
    return VARIANT_ALIAS[variant];
  }
  return variant;
}
function resolveSize(size) {
  if (!size) return "md";
  if (size in SIZE_ALIAS) return SIZE_ALIAS[size];
  return size;
}
function stopActivation(event) {
  event.preventDefault();
  event.stopPropagation();
}
var Button = React2.forwardRef(function Button2({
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
  const blockActivation = asChild && (disabled || loading);
  return /* @__PURE__ */ jsx3(
    Comp,
    {
      ref,
      "data-slot": "button",
      "data-variant": resolvedVariant,
      "data-size": resolvedSize,
      disabled: asChild ? void 0 : disabled || loading,
      "aria-busy": loading || void 0,
      "aria-disabled": blockActivation ? true : void 0,
      className: cn(
        buttonVariants({ variant: resolvedVariant, size: resolvedSize }),
        fullWidthMobile && "w-full sm:w-auto",
        className
      ),
      ...props,
      onClickCapture: blockActivation ? stopActivation : props.onClickCapture,
      children: asChild ? children : loading && iconOnly ? /* @__PURE__ */ jsx3(Loader2, { className: "animate-spin", "aria-hidden": "true" }) : /* @__PURE__ */ jsxs2(Fragment, { children: [
        loading && /* @__PURE__ */ jsx3(Loader2, { className: "animate-spin", "aria-hidden": "true" }),
        children
      ] })
    }
  );
});

// src/ui/alert-dialog.tsx
import { jsx as jsx4, jsxs as jsxs3 } from "react/jsx-runtime";
function AlertDialog({
  ...props
}) {
  return /* @__PURE__ */ jsx4(AlertDialogPrimitive.Root, { "data-slot": "alert-dialog", ...props });
}
var AlertDialogTrigger = React3.forwardRef(function AlertDialogTrigger2({
  ...props
}, ref) {
  return /* @__PURE__ */ jsx4(AlertDialogPrimitive.Trigger, { ref, "data-slot": "alert-dialog-trigger", ...props });
});
function AlertDialogPortal({
  ...props
}) {
  return /* @__PURE__ */ jsx4(AlertDialogPrimitive.Portal, { "data-slot": "alert-dialog-portal", ...props });
}
var AlertDialogOverlay = React3.forwardRef(function AlertDialogOverlay2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx4(
    AlertDialogPrimitive.Overlay,
    {
      ref,
      "data-slot": "alert-dialog-overlay",
      className: cn(
        "fixed inset-0 z-50 bg-black/50 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0",
        className
      ),
      ...props
    }
  );
});
var AlertDialogContent = React3.forwardRef(function AlertDialogContent2({
  className,
  size = "default",
  ...props
}, ref) {
  return /* @__PURE__ */ jsxs3(AlertDialogPortal, { children: [
    /* @__PURE__ */ jsx4(AlertDialogOverlay, {}),
    /* @__PURE__ */ jsx4(
      AlertDialogPrimitive.Content,
      {
        ref,
        "data-slot": "alert-dialog-content",
        "data-size": size,
        className: cn(
          "group/alert-dialog-content fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] max-h-[calc(100dvh-2rem)] overflow-y-auto translate-x-[-50%] translate-y-[-50%] gap-4 rounded-card border bg-background p-6 shadow-sm duration-200 data-[size=sm]:max-w-xs data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[size=default]:sm:max-w-lg",
          className
        ),
        ...props
      }
    )
  ] });
});
var AlertDialogHeader = React3.forwardRef(function AlertDialogHeader2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx4(
    "div",
    {
      ref,
      "data-slot": "alert-dialog-header",
      className: cn(
        "grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-6 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-left sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]",
        className
      ),
      ...props
    }
  );
});
var AlertDialogFooter = React3.forwardRef(function AlertDialogFooter2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx4(
    "div",
    {
      ref,
      "data-slot": "alert-dialog-footer",
      className: cn(
        "flex flex-col-reverse gap-2 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end",
        className
      ),
      ...props
    }
  );
});
var AlertDialogTitle = React3.forwardRef(function AlertDialogTitle2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx4(
    AlertDialogPrimitive.Title,
    {
      ref,
      "data-slot": "alert-dialog-title",
      className: cn(
        "text-lg font-semibold sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2",
        className
      ),
      ...props
    }
  );
});
var AlertDialogDescription = React3.forwardRef(function AlertDialogDescription2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx4(
    AlertDialogPrimitive.Description,
    {
      ref,
      "data-slot": "alert-dialog-description",
      className: cn("text-sm text-muted-foreground", className),
      ...props
    }
  );
});
var AlertDialogMedia = React3.forwardRef(function AlertDialogMedia2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx4(
    "div",
    {
      ref,
      "data-slot": "alert-dialog-media",
      className: cn(
        "mb-2 inline-flex size-16 items-center justify-center rounded-full bg-muted sm:group-data-[size=default]/alert-dialog-content:row-span-2 *:[svg:not([class*='size-'])]:size-8",
        className
      ),
      ...props
    }
  );
});
var AlertDialogAction = React3.forwardRef(function AlertDialogAction2({
  className,
  variant = "default",
  size = "default",
  ...props
}, ref) {
  return /* @__PURE__ */ jsx4(Button, { variant, size, asChild: true, children: /* @__PURE__ */ jsx4(
    AlertDialogPrimitive.Action,
    {
      ref,
      "data-slot": "alert-dialog-action",
      className: cn(className),
      ...props
    }
  ) });
});
var AlertDialogCancel = React3.forwardRef(function AlertDialogCancel2({
  className,
  variant = "outline",
  size = "default",
  ...props
}, ref) {
  return /* @__PURE__ */ jsx4(Button, { variant, size, asChild: true, children: /* @__PURE__ */ jsx4(
    AlertDialogPrimitive.Cancel,
    {
      ref,
      "data-slot": "alert-dialog-cancel",
      className: cn(className),
      ...props
    }
  ) });
});

// src/ui/badge.tsx
import { cva as cva2 } from "class-variance-authority";
import { Slot as Slot2 } from "radix-ui";
import { jsx as jsx5 } from "react/jsx-runtime";
var badgeVariants = cva2(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary: "bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        destructive: "bg-destructive text-white focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40 [a&]:hover:bg-destructive/90",
        outline: "border-border text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
        ghost: "[a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
        link: "text-primary underline-offset-4 [a&]:hover:underline"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot2.Root : "span";
  return /* @__PURE__ */ jsx5(
    Comp,
    {
      "data-slot": "badge",
      "data-variant": variant,
      className: cn(badgeVariants({ variant }), className),
      ...props
    }
  );
}

// src/ui/big-number.tsx
import { jsx as jsx6, jsxs as jsxs4 } from "react/jsx-runtime";
var SIZE = {
  sm: "text-title",
  md: "text-headline",
  lg: "text-display"
};
function BigNumber({
  value,
  of,
  unit,
  size = "md",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs4(
    "span",
    {
      "data-slot": "big-number",
      className: cn(
        "inline-flex flex-wrap items-baseline gap-x-1.5",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ jsx6("span", { className: cn("numeric font-semibold text-foreground", SIZE[size]), children: value }),
        of !== void 0 && of !== null && /* @__PURE__ */ jsxs4(
          "span",
          {
            className: cn(
              "numeric text-muted-foreground",
              size === "lg" ? "text-title" : "text-body"
            ),
            children: [
              "/ ",
              of
            ]
          }
        ),
        unit && /* @__PURE__ */ jsx6("span", { className: "text-body-sm text-muted-foreground", children: unit })
      ]
    }
  );
}

// src/ui/card.tsx
import * as React4 from "react";
import { jsx as jsx7, jsxs as jsxs5 } from "react/jsx-runtime";
function Card({
  title,
  description,
  action,
  headingLevel = 2,
  density = "default",
  className,
  children,
  ...props
}) {
  const Heading = `h${headingLevel}`;
  const headingId = React4.useId();
  const hasHeader = title || description || action;
  return /* @__PURE__ */ jsxs5(
    "section",
    {
      "data-slot": "card",
      "aria-labelledby": title ? headingId : void 0,
      className: cn(
        "flex flex-col rounded-card border border-border bg-card text-card-foreground shadow-flat",
        density === "compact" ? "gap-2 px-4 py-3" : "gap-4 p-4 sm:p-5",
        className
      ),
      ...props,
      children: [
        hasHeader && /* @__PURE__ */ jsxs5("div", { className: "flex flex-wrap items-start justify-between gap-x-4 gap-y-2", children: [
          /* @__PURE__ */ jsxs5("div", { className: "flex min-w-0 flex-1 flex-col gap-0.5", children: [
            title && /* @__PURE__ */ jsx7(
              Heading,
              {
                id: headingId,
                className: "m-0 text-body-sm font-semibold tracking-normal text-foreground sm:text-body",
                children: title
              }
            ),
            description && /* @__PURE__ */ jsx7("p", { className: "m-0 text-body-sm text-muted-foreground", children: description })
          ] }),
          action && /* @__PURE__ */ jsx7("div", { className: "flex shrink-0 items-center gap-2", children: action })
        ] }),
        children
      ]
    }
  );
}

// src/ui/chart.tsx
import { jsx as jsx8, jsxs as jsxs6 } from "react/jsx-runtime";
function toneColor(tone) {
  return tone === "muted" ? "var(--muted-foreground)" : `var(--${tone})`;
}
function Legend({ series }) {
  return /* @__PURE__ */ jsx8("ul", { className: "m-0 flex list-none flex-wrap gap-x-4 gap-y-1 p-0", children: series.map((s, i) => /* @__PURE__ */ jsxs6(
    "li",
    {
      className: "flex items-center gap-1.5 text-caption text-muted-foreground",
      children: [
        /* @__PURE__ */ jsx8("svg", { width: "16", height: "6", "aria-hidden": "true", className: "shrink-0", children: /* @__PURE__ */ jsx8(
          "line",
          {
            x1: "0",
            y1: "3",
            x2: "16",
            y2: "3",
            stroke: toneColor(
              s.tone ?? `chart-${i % 6 + 1}`
            ),
            strokeWidth: 2,
            strokeDasharray: s.dashed ? "3 3" : void 0
          }
        ) }),
        s.label
      ]
    },
    s.id
  )) });
}
function LineChart({
  series,
  label,
  height = 96,
  xLabels,
  legend = true,
  className,
  ...props
}) {
  const max = seriesMax(series.map((s) => s.values));
  return /* @__PURE__ */ jsxs6(
    "figure",
    {
      "data-slot": "line-chart",
      className: cn("m-0 flex flex-col gap-2", className),
      ...props,
      children: [
        /* @__PURE__ */ jsx8(
          "div",
          {
            role: "img",
            "aria-label": label,
            className: "relative",
            style: { height },
            children: /* @__PURE__ */ jsxs6(
              "svg",
              {
                viewBox: "0 0 1 1",
                preserveAspectRatio: "none",
                className: "absolute inset-0 h-full w-full overflow-visible",
                "aria-hidden": "true",
                children: [
                  /* @__PURE__ */ jsx8(
                    "line",
                    {
                      x1: "0",
                      y1: "1",
                      x2: "1",
                      y2: "1",
                      stroke: "var(--border)",
                      strokeWidth: 1,
                      vectorEffect: "non-scaling-stroke"
                    }
                  ),
                  series.map((s, i) => /* @__PURE__ */ jsx8(
                    "path",
                    {
                      d: linePath(s.values, max),
                      fill: "none",
                      stroke: toneColor(
                        s.tone ?? `chart-${i % 6 + 1}`
                      ),
                      strokeWidth: s.dashed ? 1.25 : 2,
                      strokeDasharray: s.dashed ? "4 4" : void 0,
                      strokeLinejoin: "round",
                      vectorEffect: "non-scaling-stroke"
                    },
                    s.id
                  ))
                ]
              }
            )
          }
        ),
        xLabels && /* @__PURE__ */ jsxs6(
          "div",
          {
            "aria-hidden": "true",
            className: "flex justify-between text-caption tabular-nums text-muted-foreground",
            children: [
              /* @__PURE__ */ jsx8("span", { children: xLabels[0] }),
              /* @__PURE__ */ jsx8("span", { children: xLabels[1] })
            ]
          }
        ),
        legend && series.length > 1 && /* @__PURE__ */ jsx8(Legend, { series })
      ]
    }
  );
}
function BarChart({
  bars,
  label,
  height = 96,
  tone = "chart-1",
  className,
  ...props
}) {
  const max = Math.max(1, ...bars.map((b) => b.value));
  return /* @__PURE__ */ jsxs6(
    "figure",
    {
      "data-slot": "bar-chart",
      "aria-label": label,
      className: cn("m-0 flex flex-col gap-1", className),
      ...props,
      children: [
        /* @__PURE__ */ jsx8(
          "ul",
          {
            className: "m-0 flex list-none items-end gap-1.5 p-0",
            style: { height },
            children: bars.map((b) => /* @__PURE__ */ jsxs6(
              "li",
              {
                className: "flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1",
                children: [
                  /* @__PURE__ */ jsx8("span", { className: "text-caption font-medium tabular-nums text-foreground", children: b.valueLabel ?? b.value }),
                  /* @__PURE__ */ jsx8(
                    "span",
                    {
                      "aria-hidden": "true",
                      className: "w-full max-w-10 rounded-t-sm",
                      style: {
                        height: `${barRatio(b.value, max) * 100}%`,
                        minHeight: b.value > 0 ? 2 : 0,
                        background: toneColor(b.tone ?? tone)
                      }
                    }
                  ),
                  /* @__PURE__ */ jsx8("span", { className: "sr-only", children: b.label })
                ]
              },
              b.key
            ))
          }
        ),
        /* @__PURE__ */ jsx8(
          "div",
          {
            "aria-hidden": "true",
            className: "flex gap-1.5 border-t border-border pt-1",
            children: bars.map((b) => /* @__PURE__ */ jsx8(
              "span",
              {
                className: "min-w-0 flex-1 truncate text-center text-caption text-muted-foreground",
                children: b.label
              },
              b.key
            ))
          }
        )
      ]
    }
  );
}
function PaceChart({
  actualPath,
  pacePath,
  markers = [],
  tone = "primary",
  height = 72,
  legend,
  label,
  className,
  ...props
}) {
  const color = toneColor(tone);
  return /* @__PURE__ */ jsxs6(
    "figure",
    {
      "data-slot": "pace-chart",
      "aria-label": label,
      className: cn("m-0 flex flex-col gap-2", className),
      ...props,
      children: [
        /* @__PURE__ */ jsxs6("div", { className: "relative", style: { height }, children: [
          /* @__PURE__ */ jsxs6(
            "svg",
            {
              viewBox: "0 0 1 1",
              preserveAspectRatio: "none",
              className: "absolute inset-0 h-full w-full overflow-visible",
              "aria-hidden": "true",
              children: [
                /* @__PURE__ */ jsx8(
                  "path",
                  {
                    d: pacePath,
                    fill: "none",
                    stroke: "var(--muted-foreground)",
                    strokeWidth: 1.25,
                    strokeDasharray: "4 4",
                    vectorEffect: "non-scaling-stroke",
                    opacity: 0.7
                  }
                ),
                /* @__PURE__ */ jsx8(
                  "path",
                  {
                    d: actualPath,
                    fill: "none",
                    stroke: color,
                    strokeWidth: 2,
                    strokeLinejoin: "round",
                    vectorEffect: "non-scaling-stroke"
                  }
                )
              ]
            }
          ),
          markers.map((m) => /* @__PURE__ */ jsx8(
            "span",
            {
              role: "img",
              "aria-label": m.label,
              title: m.label,
              className: "absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-card ring-2",
              style: {
                left: `${m.x * 100}%`,
                top: `${m.y * 100}%`,
                "--tw-ring-color": color
              }
            },
            m.key
          ))
        ] }),
        legend && /* @__PURE__ */ jsx8(
          Legend,
          {
            series: [
              { id: "actual", label: legend.actual, values: [], tone },
              {
                id: "pace",
                label: legend.pace,
                values: [],
                tone: "muted",
                dashed: true
              }
            ]
          }
        )
      ]
    }
  );
}

// src/ui/checkbox.tsx
import * as React5 from "react";
import { CheckIcon, MinusIcon } from "lucide-react";
import { Checkbox as CheckboxPrimitive } from "radix-ui";
import { jsx as jsx9 } from "react/jsx-runtime";
var Checkbox = React5.forwardRef(function Checkbox2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx9(
    CheckboxPrimitive.Root,
    {
      ref,
      "data-slot": "checkbox",
      className: cn(
        "peer size-4 shrink-0 cursor-pointer p-0 min-h-0! min-w-0! inline-flex items-center justify-center rounded-sm border border-input shadow-xs transition-shadow outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground dark:bg-input/30 dark:aria-invalid:ring-destructive/40 dark:data-[state=checked]:bg-primary",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsx9(
        CheckboxPrimitive.Indicator,
        {
          "data-slot": "checkbox-indicator",
          className: "grid place-content-center text-current transition-none",
          children: props.checked === "indeterminate" ? /* @__PURE__ */ jsx9(MinusIcon, { className: "size-3.5" }) : /* @__PURE__ */ jsx9(CheckIcon, { className: "size-3.5" })
        }
      )
    }
  );
});

// src/ui/chip.tsx
import { cva as cva3 } from "class-variance-authority";
import { jsxs as jsxs7 } from "react/jsx-runtime";
var chipVariants = cva3(
  "inline-flex w-fit shrink-0 items-center gap-1 whitespace-nowrap rounded-full border font-medium [&>svg]:size-3 [&>svg]:shrink-0",
  {
    variants: {
      tone: {
        neutral: "border-border bg-muted text-foreground",
        primary: "border-transparent bg-primary-subtle text-primary-strong",
        success: "border-transparent bg-success-subtle text-success-strong",
        warning: "border-transparent bg-warning-subtle text-warning-strong",
        destructive: "border-transparent bg-destructive-subtle text-destructive-strong",
        info: "border-transparent bg-info-subtle text-info-strong"
      },
      size: {
        sm: "h-5 px-2 text-caption",
        md: "h-6 px-2.5 text-body-sm"
      }
    },
    defaultVariants: { tone: "neutral", size: "sm" }
  }
);
function Chip({
  tone = "neutral",
  size = "sm",
  icon,
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs7(
    "span",
    {
      "data-slot": "chip",
      "data-tone": tone,
      className: cn(chipVariants({ tone, size }), className),
      ...props,
      children: [
        icon,
        children
      ]
    }
  );
}

// src/ui/dialog.tsx
import * as React6 from "react";
import { XIcon } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { jsx as jsx10, jsxs as jsxs8 } from "react/jsx-runtime";
function Dialog({
  ...props
}) {
  return /* @__PURE__ */ jsx10(DialogPrimitive.Root, { "data-slot": "dialog", ...props });
}
var DialogTrigger = React6.forwardRef(function DialogTrigger2({
  ...props
}, ref) {
  return /* @__PURE__ */ jsx10(DialogPrimitive.Trigger, { ref, "data-slot": "dialog-trigger", ...props });
});
function DialogPortal({
  ...props
}) {
  return /* @__PURE__ */ jsx10(DialogPrimitive.Portal, { "data-slot": "dialog-portal", ...props });
}
var DialogClose = React6.forwardRef(function DialogClose2({
  ...props
}, ref) {
  return /* @__PURE__ */ jsx10(DialogPrimitive.Close, { ref, "data-slot": "dialog-close", ...props });
});
var DialogOverlay = React6.forwardRef(function DialogOverlay2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx10(
    DialogPrimitive.Overlay,
    {
      ref,
      "data-slot": "dialog-overlay",
      className: cn(
        "fixed inset-0 z-50 bg-black/50 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0",
        className
      ),
      ...props
    }
  );
});
function StandInOverlay({ className }) {
  return /* @__PURE__ */ jsx10(
    "div",
    {
      "data-slot": "dialog-overlay",
      "aria-hidden": "true",
      className: cn(
        "fixed inset-0 z-50 bg-black/50 animate-in fade-in-0",
        className
      )
    }
  );
}
var DialogContent = React6.forwardRef(function DialogContent2({
  className,
  overlayClassName,
  children,
  showCloseButton = true,
  modal = true,
  // The open/close zoom is a transform, and a child that measures itself
  // with getBoundingClientRect() while it runs (a canvas cropper) reads a
  // 95 % box. Such content asks for the fade alone.
  zoom = true,
  ...props
}, ref) {
  return /* @__PURE__ */ jsxs8(DialogPortal, { "data-slot": "dialog-portal", children: [
    modal ? /* @__PURE__ */ jsx10(DialogOverlay, { className: overlayClassName }) : /* @__PURE__ */ jsx10(StandInOverlay, { className: overlayClassName }),
    /* @__PURE__ */ jsxs8(
      DialogPrimitive.Content,
      {
        ref,
        "data-slot": "dialog-content",
        className: cn(
          "fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-card border bg-background p-6 shadow-sm duration-200 outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 sm:max-w-lg",
          zoom && "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
          className
        ),
        ...props,
        children: [
          children,
          showCloseButton && /* @__PURE__ */ jsxs8(
            DialogPrimitive.Close,
            {
              "data-slot": "dialog-close",
              className: "absolute top-4 right-4 cursor-pointer rounded-field border border-transparent px-3.5 py-[0.5em] text-sm font-medium opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
              children: [
                /* @__PURE__ */ jsx10(XIcon, {}),
                /* @__PURE__ */ jsx10("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
});
var DialogHeader = React6.forwardRef(function DialogHeader2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx10(
    "div",
    {
      ref,
      "data-slot": "dialog-header",
      className: cn("flex flex-col gap-2 text-center sm:text-left", className),
      ...props
    }
  );
});
var DialogFooter = React6.forwardRef(function DialogFooter2({
  className,
  showCloseButton = false,
  children,
  ...props
}, ref) {
  return /* @__PURE__ */ jsxs8(
    "div",
    {
      ref,
      "data-slot": "dialog-footer",
      className: cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      ),
      ...props,
      children: [
        children,
        showCloseButton && /* @__PURE__ */ jsx10(DialogPrimitive.Close, { asChild: true, children: /* @__PURE__ */ jsx10(Button, { variant: "outline", children: "Close" }) })
      ]
    }
  );
});
var DialogTitle = React6.forwardRef(function DialogTitle2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx10(
    DialogPrimitive.Title,
    {
      ref,
      "data-slot": "dialog-title",
      className: cn("text-lg leading-none font-semibold", className),
      ...props
    }
  );
});
var DialogDescription = React6.forwardRef(function DialogDescription2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx10(
    DialogPrimitive.Description,
    {
      ref,
      "data-slot": "dialog-description",
      className: cn("text-sm text-muted-foreground", className),
      ...props
    }
  );
});

// src/ui/dropdown-menu.tsx
import * as React7 from "react";
import { CheckIcon as CheckIcon2, ChevronRightIcon, CircleIcon } from "lucide-react";
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui";
import { jsx as jsx11, jsxs as jsxs9 } from "react/jsx-runtime";
function DropdownMenu({
  ...props
}) {
  return /* @__PURE__ */ jsx11(DropdownMenuPrimitive.Root, { "data-slot": "dropdown-menu", ...props });
}
function DropdownMenuPortal({
  ...props
}) {
  return /* @__PURE__ */ jsx11(DropdownMenuPrimitive.Portal, { "data-slot": "dropdown-menu-portal", ...props });
}
var DropdownMenuTrigger = React7.forwardRef(function DropdownMenuTrigger2({
  ...props
}, ref) {
  return /* @__PURE__ */ jsx11(
    DropdownMenuPrimitive.Trigger,
    {
      ref,
      "data-slot": "dropdown-menu-trigger",
      ...props
    }
  );
});
var DropdownMenuContent = React7.forwardRef(function DropdownMenuContent2({
  className,
  sideOffset = 4,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx11(DropdownMenuPrimitive.Portal, { children: /* @__PURE__ */ jsx11(
    DropdownMenuPrimitive.Content,
    {
      ref,
      "data-slot": "dropdown-menu-content",
      sideOffset,
      className: cn(
        "z-50 max-h-(--radix-dropdown-menu-content-available-height) min-w-[8rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-field border bg-popover p-1 text-popover-foreground shadow-sm data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
        className
      ),
      ...props
    }
  ) });
});
var DropdownMenuGroup = React7.forwardRef(function DropdownMenuGroup2({
  ...props
}, ref) {
  return /* @__PURE__ */ jsx11(DropdownMenuPrimitive.Group, { ref, "data-slot": "dropdown-menu-group", ...props });
});
var DropdownMenuItem = React7.forwardRef(function DropdownMenuItem2({
  className,
  inset,
  variant = "default",
  ...props
}, ref) {
  return /* @__PURE__ */ jsx11(
    DropdownMenuPrimitive.Item,
    {
      ref,
      "data-slot": "dropdown-menu-item",
      "data-inset": inset,
      "data-variant": variant,
      className: cn(
        "relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground data-[variant=destructive]:*:[svg]:text-destructive!",
        className
      ),
      ...props
    }
  );
});
var DropdownMenuCheckboxItem = React7.forwardRef(function DropdownMenuCheckboxItem2({
  className,
  children,
  checked,
  ...props
}, ref) {
  return /* @__PURE__ */ jsxs9(
    DropdownMenuPrimitive.CheckboxItem,
    {
      ref,
      "data-slot": "dropdown-menu-checkbox-item",
      className: cn(
        "relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      ),
      checked,
      ...props,
      children: [
        /* @__PURE__ */ jsx11("span", { className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center", children: /* @__PURE__ */ jsx11(DropdownMenuPrimitive.ItemIndicator, { children: /* @__PURE__ */ jsx11(CheckIcon2, { className: "size-4" }) }) }),
        children
      ]
    }
  );
});
var DropdownMenuRadioGroup = React7.forwardRef(function DropdownMenuRadioGroup2({
  ...props
}, ref) {
  return /* @__PURE__ */ jsx11(
    DropdownMenuPrimitive.RadioGroup,
    {
      ref,
      "data-slot": "dropdown-menu-radio-group",
      ...props
    }
  );
});
var DropdownMenuRadioItem = React7.forwardRef(function DropdownMenuRadioItem2({
  className,
  children,
  ...props
}, ref) {
  return /* @__PURE__ */ jsxs9(
    DropdownMenuPrimitive.RadioItem,
    {
      ref,
      "data-slot": "dropdown-menu-radio-item",
      className: cn(
        "relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ jsx11("span", { className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center", children: /* @__PURE__ */ jsx11(DropdownMenuPrimitive.ItemIndicator, { children: /* @__PURE__ */ jsx11(CircleIcon, { className: "size-2 fill-current" }) }) }),
        children
      ]
    }
  );
});
var DropdownMenuLabel = React7.forwardRef(function DropdownMenuLabel2({
  className,
  inset,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx11(
    DropdownMenuPrimitive.Label,
    {
      ref,
      "data-slot": "dropdown-menu-label",
      "data-inset": inset,
      className: cn(
        "px-2 py-1.5 text-sm font-medium data-[inset]:pl-8",
        className
      ),
      ...props
    }
  );
});
var DropdownMenuSeparator = React7.forwardRef(function DropdownMenuSeparator2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx11(
    DropdownMenuPrimitive.Separator,
    {
      ref,
      "data-slot": "dropdown-menu-separator",
      className: cn("-mx-1 my-1 h-px bg-border", className),
      ...props
    }
  );
});
var DropdownMenuShortcut = React7.forwardRef(function DropdownMenuShortcut2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx11(
    "span",
    {
      ref,
      "data-slot": "dropdown-menu-shortcut",
      className: cn(
        "ml-auto text-xs tracking-widest text-muted-foreground",
        className
      ),
      ...props
    }
  );
});
function DropdownMenuSub({
  ...props
}) {
  return /* @__PURE__ */ jsx11(DropdownMenuPrimitive.Sub, { "data-slot": "dropdown-menu-sub", ...props });
}
var DropdownMenuSubTrigger = React7.forwardRef(function DropdownMenuSubTrigger2({
  className,
  inset,
  children,
  ...props
}, ref) {
  return /* @__PURE__ */ jsxs9(
    DropdownMenuPrimitive.SubTrigger,
    {
      ref,
      "data-slot": "dropdown-menu-sub-trigger",
      "data-inset": inset,
      className: cn(
        "flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[inset]:pl-8 data-[state=open]:bg-accent data-[state=open]:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
        className
      ),
      ...props,
      children: [
        children,
        /* @__PURE__ */ jsx11(ChevronRightIcon, { className: "ml-auto size-4" })
      ]
    }
  );
});
var DropdownMenuSubContent = React7.forwardRef(function DropdownMenuSubContent2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx11(
    DropdownMenuPrimitive.SubContent,
    {
      ref,
      "data-slot": "dropdown-menu-sub-content",
      className: cn(
        "z-50 min-w-[8rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-hidden rounded-field border bg-popover p-1 text-popover-foreground shadow-sm data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
        className
      ),
      ...props
    }
  );
});

// src/ui/empty-state.tsx
import { jsx as jsx12, jsxs as jsxs10 } from "react/jsx-runtime";
function EmptyState({
  icon,
  title,
  description,
  action,
  density = "default",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs10(
    "div",
    {
      "data-slot": "empty-state",
      className: cn(
        "flex flex-col items-center gap-2 rounded-card border border-dashed border-border text-center",
        density === "compact" ? "px-4 py-5" : "px-6 py-10",
        className
      ),
      ...props,
      children: [
        icon && /* @__PURE__ */ jsx12(
          "span",
          {
            "aria-hidden": "true",
            className: "mb-1 flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground [&>svg]:size-5",
            children: icon
          }
        ),
        /* @__PURE__ */ jsx12("p", { className: "m-0 text-body font-semibold text-foreground", children: title }),
        description && /* @__PURE__ */ jsx12("p", { className: "m-0 max-w-md text-body-sm text-muted-foreground", children: description }),
        action && /* @__PURE__ */ jsx12("div", { className: "mt-2", children: action })
      ]
    }
  );
}

// src/ui/input.tsx
import * as React8 from "react";
import { jsx as jsx13 } from "react/jsx-runtime";
var Input = React8.forwardRef(function Input2({ className, type, ...props }, ref) {
  return /* @__PURE__ */ jsx13(
    "input",
    {
      ref,
      type,
      "data-slot": "input",
      className: cn(
        "h-9 w-full min-w-0 rounded-field border border-input bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/30",
        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
        className
      ),
      ...props
    }
  );
});

// src/ui/label.tsx
import * as React9 from "react";
import { Label as LabelPrimitive } from "radix-ui";
import { jsx as jsx14 } from "react/jsx-runtime";
var Label = React9.forwardRef(function Label2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx14(
    LabelPrimitive.Root,
    {
      ref,
      "data-slot": "label",
      className: cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      ),
      ...props
    }
  );
});

// src/ui/list-row.tsx
import { Fragment as Fragment2, jsx as jsx15, jsxs as jsxs11 } from "react/jsx-runtime";
function ListRow({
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
}) {
  const Link = useRascalLink();
  const interactive = Boolean(onSelect || href);
  const body = /* @__PURE__ */ jsxs11(Fragment2, { children: [
    leading && /* @__PURE__ */ jsx15(
      "span",
      {
        "aria-hidden": "true",
        className: "flex shrink-0 self-start pt-0.5 text-primary-strong [&>svg]:size-4",
        children: leading
      }
    ),
    /* @__PURE__ */ jsxs11("span", { className: "flex min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ jsxs11("span", { className: "flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1", children: [
        /* @__PURE__ */ jsx15(
          "span",
          {
            className: cn(
              "min-w-0 text-body-sm font-medium text-foreground",
              truncate && "truncate"
            ),
            children: title
          }
        ),
        meta
      ] }),
      description && /* @__PURE__ */ jsx15(
        "span",
        {
          className: cn(
            "text-muted-foreground",
            density === "compact" ? "text-caption" : "text-body-sm"
          ),
          children: description
        }
      )
    ] }),
    trailing && /* @__PURE__ */ jsx15("span", { className: "shrink-0 text-body-sm", children: trailing })
  ] });
  const pad = density === "compact" ? "gap-2.5 py-1" : "gap-3 py-2.5";
  const hit = cn(
    "flex min-w-0 flex-1 items-center rounded-field border-0 bg-transparent px-2 text-left text-foreground no-underline",
    "transition-colors duration-150 ease-standard hover:bg-muted",
    "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
    selected && "bg-muted",
    pad
  );
  return /* @__PURE__ */ jsxs11(
    Comp,
    {
      "data-slot": "list-row",
      "data-density": density,
      "data-interactive": interactive || void 0,
      className: cn(
        "flex min-w-0 items-center",
        interactive ? "gap-1.5" : pad,
        className
      ),
      ...props,
      children: [
        href ? /* @__PURE__ */ jsx15(
          Link,
          {
            href,
            className: hit,
            "aria-current": selected ? "true" : void 0,
            children: body
          }
        ) : onSelect ? /* @__PURE__ */ jsx15(
          "button",
          {
            type: "button",
            "data-slot": "button",
            onClick: onSelect,
            className: cn(hit, "cursor-pointer"),
            "aria-current": selected ? "true" : void 0,
            children: body
          }
        ) : body,
        action && /* @__PURE__ */ jsx15("span", { className: "flex shrink-0 items-center gap-1.5", children: action })
      ]
    }
  );
}

// src/ui/notice.tsx
import * as React10 from "react";
import { cva as cva4 } from "class-variance-authority";
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from "lucide-react";
import { jsx as jsx16, jsxs as jsxs12 } from "react/jsx-runtime";
var TONE_ICON = {
  warning: TriangleAlert,
  error: CircleAlert,
  info: Info,
  success: CircleCheck,
  neutral: Info
};
var TONE_ICON_CLASS = {
  warning: "text-[color-mix(in_oklch,var(--warning)_75%,black)] dark:text-warning",
  error: "text-destructive",
  info: "text-info",
  success: "text-[color-mix(in_oklch,var(--success)_80%,black)] dark:text-success",
  neutral: "text-muted-foreground"
};
var noticeVariants = cva4(
  "flex items-start rounded-card border border-border text-left",
  {
    variants: {
      surface: {
        muted: "bg-muted/60",
        card: "bg-card shadow-xs"
      },
      size: {
        default: "gap-3 px-4 py-3 text-sm",
        sm: "gap-2.5 px-3 py-2 text-body-sm leading-snug"
      }
    },
    defaultVariants: { surface: "muted", size: "default" }
  }
);
var ACTION_BASE = "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-field border-0 px-3 py-0 text-sm font-medium no-underline transition-colors disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:size-3.5 [&_svg]:shrink-0";
var noticeActionClass = `${ACTION_BASE} bg-card text-foreground ring-1 ring-inset ring-border hover:bg-muted hover:text-foreground`;
var noticePrimaryActionClass = `${ACTION_BASE} bg-foreground text-background hover:bg-foreground/85 hover:text-background`;
var noticeDestructiveActionClass = `${ACTION_BASE} bg-destructive text-white hover:bg-destructive/90 hover:text-white`;
function Notice({
  tone = "warning",
  surface,
  size,
  title,
  icon,
  action,
  onDismiss,
  dismissLabel = "Sulje",
  className,
  children,
  ...props
}) {
  const Icon = icon === void 0 ? TONE_ICON[tone] : icon;
  const hasBody = children !== void 0 && children !== null && children !== false;
  return /* @__PURE__ */ jsxs12(
    "div",
    {
      "data-slot": "notice",
      "data-tone": tone,
      className: cn(noticeVariants({ surface, size }), className),
      ...props,
      children: [
        React10.isValidElement(Icon) ? Icon : Icon ? /* @__PURE__ */ jsx16(
          Icon,
          {
            "aria-hidden": "true",
            className: cn(
              "shrink-0",
              size === "sm" ? "mt-px size-3.5" : "mt-0.5 size-4",
              TONE_ICON_CLASS[tone]
            )
          }
        ) : null,
        /* @__PURE__ */ jsxs12("div", { className: "flex min-w-0 flex-1 flex-col gap-1", children: [
          title ? /* @__PURE__ */ jsx16("p", { className: "m-0 font-medium text-foreground", children: title }) : null,
          hasBody ? /* @__PURE__ */ jsx16(
            "div",
            {
              className: cn(
                "min-w-0 [&_p]:m-0",
                title ? "text-muted-foreground" : "text-foreground"
              ),
              children
            }
          ) : null,
          action ? /* @__PURE__ */ jsx16("div", { className: "mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-2", children: action }) : null
        ] }),
        onDismiss ? /* @__PURE__ */ jsx16(
          "button",
          {
            type: "button",
            onClick: onDismiss,
            "aria-label": dismissLabel,
            className: "-mt-0.5 -mr-1.5 inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md border-0 bg-transparent p-0 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
            children: /* @__PURE__ */ jsx16(X, { "aria-hidden": "true", className: "size-4 shrink-0" })
          }
        ) : null
      ]
    }
  );
}

// src/ui/page-header.tsx
import { Search } from "lucide-react";
import { jsx as jsx17, jsxs as jsxs13 } from "react/jsx-runtime";
function PageHeader({
  label,
  title,
  description,
  actions,
  search,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs13(
    "header",
    {
      "data-slot": "page-header",
      className: cn("flex flex-col gap-3", className),
      ...props,
      children: [
        (search || actions) && /* @__PURE__ */ jsxs13("div", { className: "flex flex-wrap items-center justify-between gap-3 sm:order-none", children: [
          /* @__PURE__ */ jsx17("span", { className: "text-body-sm font-medium text-muted-foreground", children: label }),
          /* @__PURE__ */ jsxs13("div", { className: "flex flex-wrap items-center gap-2", children: [
            search,
            actions
          ] })
        ] }),
        !search && !actions && /* @__PURE__ */ jsx17("span", { className: "text-body-sm font-medium text-muted-foreground", children: label }),
        /* @__PURE__ */ jsxs13("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ jsx17("h1", { className: "m-0 max-w-4xl text-title font-semibold tracking-tight text-foreground sm:text-headline", children: title }),
          description && /* @__PURE__ */ jsx17("p", { className: "m-0 max-w-3xl text-body text-muted-foreground", children: description })
        ] })
      ]
    }
  );
}
function SearchPill({
  label = "Hae",
  shortcut = "\u2318K",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs13(
    "button",
    {
      type: "button",
      "data-slot": "button",
      "aria-keyshortcuts": "Meta+K Control+K",
      className: cn(
        "inline-flex h-8 cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-3 text-body-sm text-muted-foreground",
        "transition-colors duration-150 ease-standard hover:text-foreground",
        "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ jsx17(Search, { "aria-hidden": "true", className: "size-4" }),
        /* @__PURE__ */ jsx17("span", { children: label }),
        /* @__PURE__ */ jsx17("kbd", { className: "numeric rounded-sm border border-border bg-muted px-1 text-caption text-muted-foreground", children: shortcut })
      ]
    }
  );
}

// src/ui/popover.tsx
import * as React11 from "react";
import { Popover as PopoverPrimitive } from "radix-ui";
import { jsx as jsx18 } from "react/jsx-runtime";
function Popover({
  ...props
}) {
  return /* @__PURE__ */ jsx18(PopoverPrimitive.Root, { "data-slot": "popover", ...props });
}
var PopoverTrigger = React11.forwardRef(function PopoverTrigger2({
  ...props
}, ref) {
  return /* @__PURE__ */ jsx18(PopoverPrimitive.Trigger, { ref, "data-slot": "popover-trigger", ...props });
});
var PopoverContent = React11.forwardRef(function PopoverContent2({
  className,
  align = "center",
  sideOffset = 4,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx18(PopoverPrimitive.Portal, { children: /* @__PURE__ */ jsx18(
    PopoverPrimitive.Content,
    {
      ref,
      "data-slot": "popover-content",
      align,
      sideOffset,
      className: cn(
        "z-50 w-72 origin-(--radix-popover-content-transform-origin) rounded-card border bg-popover p-4 text-popover-foreground shadow-sm outline-hidden data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
        className
      ),
      ...props
    }
  ) });
});
var PopoverAnchor = React11.forwardRef(function PopoverAnchor2({
  ...props
}, ref) {
  return /* @__PURE__ */ jsx18(PopoverPrimitive.Anchor, { ref, "data-slot": "popover-anchor", ...props });
});
var PopoverHeader = React11.forwardRef(function PopoverHeader2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx18(
    "div",
    {
      ref,
      "data-slot": "popover-header",
      className: cn("flex flex-col gap-1 text-sm", className),
      ...props
    }
  );
});
var PopoverTitle = React11.forwardRef(function PopoverTitle2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx18(
    "div",
    {
      ref,
      "data-slot": "popover-title",
      className: cn("font-medium", className),
      ...props
    }
  );
});
var PopoverDescription = React11.forwardRef(function PopoverDescription2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx18(
    "p",
    {
      ref,
      "data-slot": "popover-description",
      className: cn("text-muted-foreground", className),
      ...props
    }
  );
});

// src/ui/segmented-control.tsx
import * as React12 from "react";
import { jsx as jsx19, jsxs as jsxs14 } from "react/jsx-runtime";
function SegmentedControl({
  options,
  value,
  onChange,
  size = "md",
  className,
  "aria-label": ariaLabel
}) {
  const refs = React12.useRef([]);
  const enabled = options.map((o, i) => ({ o, i })).filter(({ o }) => !o.disabled);
  const tabStop = enabled.find(({ o }) => o.value === value)?.i ?? enabled[0]?.i ?? -1;
  const move = (from, delta) => {
    if (!enabled.length) return;
    const pos = enabled.findIndex(({ i }) => i === from);
    const nextPos = delta === "first" ? 0 : delta === "last" ? enabled.length - 1 : (pos + delta + enabled.length) % enabled.length;
    const next = enabled[nextPos];
    if (!next) return;
    onChange(next.o.value);
    refs.current[next.i]?.focus();
  };
  const onKeyDown = (e, index) => {
    const keys = {
      ArrowRight: 1,
      ArrowDown: 1,
      ArrowLeft: -1,
      ArrowUp: -1,
      Home: "first",
      End: "last"
    };
    const delta = keys[e.key];
    if (delta === void 0) return;
    e.preventDefault();
    move(index, delta);
  };
  return /* @__PURE__ */ jsx19(
    "div",
    {
      role: "radiogroup",
      "aria-label": ariaLabel,
      "data-slot": "segmented-control",
      className: cn(
        "inline-flex gap-0.5 rounded-full border border-border bg-muted p-0.5",
        className
      ),
      children: options.map((option, index) => {
        const checked = option.value === value;
        return /* @__PURE__ */ jsxs14(
          "button",
          {
            ref: (el) => {
              refs.current[index] = el;
            },
            type: "button",
            role: "radio",
            "aria-checked": checked,
            "aria-label": option["aria-label"],
            disabled: option.disabled,
            tabIndex: index === tabStop ? 0 : -1,
            "data-slot": "button",
            onClick: () => onChange(option.value),
            onKeyDown: (e) => onKeyDown(e, index),
            className: cn(
              "inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full border-0 px-3 font-medium",
              "transition-[color,background-color,box-shadow] duration-150 ease-standard",
              "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
              "disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
              size === "sm" ? "h-7 text-caption" : "h-8 text-body-sm",
              checked ? "bg-card text-foreground shadow-xs" : "bg-transparent text-muted-foreground hover:text-foreground"
            ),
            children: [
              option.icon,
              option.label
            ]
          },
          option.value
        );
      })
    }
  );
}

// src/ui/select.tsx
import * as React13 from "react";
import { CheckIcon as CheckIcon3, ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import { Select as SelectPrimitive } from "radix-ui";
import { jsx as jsx20, jsxs as jsxs15 } from "react/jsx-runtime";
function Select({
  ...props
}) {
  return /* @__PURE__ */ jsx20(SelectPrimitive.Root, { "data-slot": "select", ...props });
}
var SelectGroup = React13.forwardRef(function SelectGroup2({
  ...props
}, ref) {
  return /* @__PURE__ */ jsx20(SelectPrimitive.Group, { ref, "data-slot": "select-group", ...props });
});
var SelectValue = React13.forwardRef(function SelectValue2({
  ...props
}, ref) {
  return /* @__PURE__ */ jsx20(SelectPrimitive.Value, { ref, "data-slot": "select-value", ...props });
});
var SelectTrigger = React13.forwardRef(function SelectTrigger2({
  className,
  size = "default",
  children,
  ...props
}, ref) {
  return /* @__PURE__ */ jsxs15(
    SelectPrimitive.Trigger,
    {
      ref,
      "data-slot": "select-trigger",
      "data-size": size,
      className: cn(
        "flex w-fit cursor-pointer items-center justify-between gap-2 rounded-field border border-input bg-transparent px-3 py-2 text-sm font-medium whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[placeholder]:text-muted-foreground data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
        className
      ),
      ...props,
      children: [
        children,
        /* @__PURE__ */ jsx20(SelectPrimitive.Icon, { asChild: true, children: /* @__PURE__ */ jsx20(ChevronDownIcon, { className: "size-4 opacity-50" }) })
      ]
    }
  );
});
var SelectContent = React13.forwardRef(function SelectContent2({
  className,
  children,
  position = "item-aligned",
  align = "center",
  ...props
}, ref) {
  return /* @__PURE__ */ jsx20(SelectPrimitive.Portal, { children: /* @__PURE__ */ jsxs15(
    SelectPrimitive.Content,
    {
      ref,
      "data-slot": "select-content",
      className: cn(
        "relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-field border bg-popover text-popover-foreground shadow-sm data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
        position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
        className
      ),
      position,
      align,
      ...props,
      children: [
        /* @__PURE__ */ jsx20(SelectScrollUpButton, {}),
        /* @__PURE__ */ jsx20(
          SelectPrimitive.Viewport,
          {
            className: cn(
              "p-1",
              position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)] scroll-my-1"
            ),
            children
          }
        ),
        /* @__PURE__ */ jsx20(SelectScrollDownButton, {})
      ]
    }
  ) });
});
var SelectLabel = React13.forwardRef(function SelectLabel2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx20(
    SelectPrimitive.Label,
    {
      ref,
      "data-slot": "select-label",
      className: cn("px-2 py-1.5 text-xs text-muted-foreground", className),
      ...props
    }
  );
});
var SelectItem = React13.forwardRef(function SelectItem2({
  className,
  children,
  ...props
}, ref) {
  return /* @__PURE__ */ jsxs15(
    SelectPrimitive.Item,
    {
      ref,
      "data-slot": "select-item",
      className: cn(
        "relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ jsx20(
          "span",
          {
            "data-slot": "select-item-indicator",
            className: "absolute right-2 flex size-3.5 items-center justify-center",
            children: /* @__PURE__ */ jsx20(SelectPrimitive.ItemIndicator, { children: /* @__PURE__ */ jsx20(CheckIcon3, { className: "size-4" }) })
          }
        ),
        /* @__PURE__ */ jsx20(SelectPrimitive.ItemText, { children })
      ]
    }
  );
});
var SelectSeparator = React13.forwardRef(function SelectSeparator2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx20(
    SelectPrimitive.Separator,
    {
      ref,
      "data-slot": "select-separator",
      className: cn("pointer-events-none -mx-1 my-1 h-px bg-border", className),
      ...props
    }
  );
});
var SelectScrollUpButton = React13.forwardRef(function SelectScrollUpButton2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx20(
    SelectPrimitive.ScrollUpButton,
    {
      ref,
      "data-slot": "select-scroll-up-button",
      className: cn(
        "flex cursor-default items-center justify-center py-1",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsx20(ChevronUpIcon, { className: "size-4" })
    }
  );
});
var SelectScrollDownButton = React13.forwardRef(function SelectScrollDownButton2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx20(
    SelectPrimitive.ScrollDownButton,
    {
      ref,
      "data-slot": "select-scroll-down-button",
      className: cn(
        "flex cursor-default items-center justify-center py-1",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsx20(ChevronDownIcon, { className: "size-4" })
    }
  );
});

// src/ui/selectable-tile.tsx
import { jsx as jsx21 } from "react/jsx-runtime";
function tileClass(selected, density = "default") {
  return cn(
    "group/tile flex min-w-0 cursor-pointer flex-col rounded-card border bg-card text-left text-foreground",
    "transition-[border-color,box-shadow,background-color] duration-150 ease-standard",
    "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
    "disabled:pointer-events-none disabled:opacity-50",
    density === "compact" ? "gap-1.5 p-3" : "gap-2.5 p-4",
    selected ? "border-foreground shadow-raised" : "border-border hover:border-foreground/20 hover:shadow-raised"
  );
}
function SelectableTile(props) {
  const Link = useRascalLink();
  if (props.href !== void 0) {
    const { href, selected: selected2, density: density2, className: className2, children: children2, ...rest2 } = props;
    return /* @__PURE__ */ jsx21(
      Link,
      {
        href,
        "data-slot": "selectable-tile",
        "data-selected": selected2 || void 0,
        className: cn(tileClass(selected2, density2), "no-underline", className2),
        ...rest2,
        children: children2
      }
    );
  }
  const { selected, density, className, children, onClick, ...rest } = props;
  return /* @__PURE__ */ jsx21(
    "button",
    {
      type: "button",
      "data-slot": "button",
      "data-tile": "",
      "aria-pressed": selected,
      onClick,
      className: cn(tileClass(selected, density), className),
      ...rest,
      children
    }
  );
}

// src/ui/separator.tsx
import { Separator as SeparatorPrimitive } from "radix-ui";
import { jsx as jsx22 } from "react/jsx-runtime";
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  return /* @__PURE__ */ jsx22(
    SeparatorPrimitive.Root,
    {
      "data-slot": "separator",
      decorative,
      orientation,
      className: cn(
        "shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className
      ),
      ...props
    }
  );
}

// src/ui/skeleton.tsx
import { jsx as jsx23 } from "react/jsx-runtime";
function Skeleton({ className, ...props }) {
  return /* @__PURE__ */ jsx23(
    "div",
    {
      "data-slot": "skeleton",
      className: cn("animate-pulse rounded-md bg-accent", className),
      ...props
    }
  );
}

// src/ui/trend-label.tsx
import { jsx as jsx24, jsxs as jsxs16 } from "react/jsx-runtime";
var ARROW = {
  up: "\u25B2",
  flat: "\u25AC",
  down: "\u25BC"
};
var DEFAULT_TONE = {
  up: "success",
  flat: "neutral",
  down: "destructive"
};
var TONE_CLASS = {
  success: "text-success-strong",
  warning: "text-warning-strong",
  destructive: "text-destructive-strong",
  neutral: "text-muted-foreground"
};
function TrendLabel({
  direction,
  tone,
  size = "sm",
  className,
  children,
  ...props
}) {
  const resolved = tone ?? DEFAULT_TONE[direction];
  return /* @__PURE__ */ jsxs16(
    "span",
    {
      "data-slot": "trend-label",
      "data-direction": direction,
      "data-tone": resolved,
      className: cn(
        "inline-flex items-center gap-1 font-medium",
        size === "sm" ? "text-caption" : "text-body-sm",
        TONE_CLASS[resolved],
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ jsx24("span", { "aria-hidden": "true", className: "text-[0.7em] leading-none", children: ARROW[direction] }),
        children
      ]
    }
  );
}

// src/ui/stat-tile.tsx
import { jsx as jsx25, jsxs as jsxs17 } from "react/jsx-runtime";
function StatTile({
  label,
  value,
  of,
  unit,
  target,
  trend,
  className,
  ...props
}) {
  const tone = trend ? trend.tone ?? (trend.direction === "flat" ? "neutral" : trend.positive ?? trend.direction === "up" ? "success" : "destructive") : void 0;
  return /* @__PURE__ */ jsxs17(
    "div",
    {
      "data-slot": "stat-tile",
      className: cn(
        "flex min-w-0 flex-col gap-1 rounded-card border border-border bg-card px-4 py-3",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ jsx25("span", { className: "text-body-sm text-muted-foreground", children: label }),
        /* @__PURE__ */ jsx25(BigNumber, { value, of, unit }),
        target && /* @__PURE__ */ jsx25("span", { className: "text-caption text-muted-foreground", children: target }),
        trend && /* @__PURE__ */ jsx25(TrendLabel, { direction: trend.direction, tone, children: trend.text })
      ]
    }
  );
}

// src/ui/status-line.tsx
import * as React14 from "react";
import { jsx as jsx26, jsxs as jsxs18 } from "react/jsx-runtime";
function StatusLine({
  title,
  hint,
  items,
  max = 3,
  className,
  ...props
}) {
  const headingId = React14.useId();
  if (!items.length) return null;
  return /* @__PURE__ */ jsxs18(
    "section",
    {
      "data-slot": "status-line",
      "aria-labelledby": headingId,
      className: cn(
        "rounded-card border border-border bg-card px-4 py-3",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ jsx26(
          "h3",
          {
            id: headingId,
            className: "m-0 text-body-sm font-semibold tracking-normal text-foreground",
            children: title
          }
        ),
        hint && /* @__PURE__ */ jsx26("p", { className: "m-0 mb-2 text-caption text-muted-foreground", children: hint }),
        /* @__PURE__ */ jsx26("ul", { className: "m-0 flex list-none flex-col gap-1.5 p-0", children: items.slice(0, max).map((item) => /* @__PURE__ */ jsxs18("li", { className: "flex items-start gap-2.5", children: [
          item.icon && /* @__PURE__ */ jsx26(
            "span",
            {
              "aria-hidden": "true",
              className: "mt-0.5 flex shrink-0 text-primary-strong [&>svg]:size-4",
              children: item.icon
            }
          ),
          /* @__PURE__ */ jsx26("span", { className: "min-w-0 flex-1 text-body-sm text-foreground", children: item.text }),
          item.action && /* @__PURE__ */ jsx26("span", { className: "shrink-0", children: item.action })
        ] }, item.key)) })
      ]
    }
  );
}

// src/ui/switch.tsx
import * as React15 from "react";
import { Switch as SwitchPrimitive } from "radix-ui";
import { jsx as jsx27 } from "react/jsx-runtime";
var Switch = React15.forwardRef(function Switch2({
  className,
  size = "default",
  ...props
}, ref) {
  return /* @__PURE__ */ jsx27(
    SwitchPrimitive.Root,
    {
      ref,
      "data-slot": "switch",
      "data-size": size,
      className: cn(
        "peer group/switch inline-flex shrink-0 cursor-pointer items-center p-0 rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-[1.15rem] data-[size=default]:w-8 data-[size=sm]:h-3.5 data-[size=sm]:w-6 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input dark:data-[state=unchecked]:bg-input/80",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsx27(
        SwitchPrimitive.Thumb,
        {
          "data-slot": "switch-thumb",
          className: cn(
            "pointer-events-none block rounded-full ring-0 data-[state=checked]:bg-background data-[state=unchecked]:bg-muted-foreground transition-transform group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0 dark:data-[state=checked]:bg-primary-foreground dark:data-[state=unchecked]:bg-foreground"
          )
        }
      )
    }
  );
});

// src/ui/textarea.tsx
import * as React16 from "react";
import { jsx as jsx28 } from "react/jsx-runtime";
var Textarea = React16.forwardRef(function Textarea2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx28(
    "textarea",
    {
      ref,
      "data-slot": "textarea",
      className: cn(
        "flex field-sizing-content min-h-16 w-full rounded-field border border-input bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:ring-destructive/40",
        className
      ),
      ...props
    }
  );
});

// src/ui/tooltip.tsx
import * as React17 from "react";
import { Tooltip as TooltipPrimitive } from "radix-ui";
import { jsx as jsx29, jsxs as jsxs19 } from "react/jsx-runtime";
function TooltipProvider({
  delayDuration = 0,
  ...props
}) {
  return /* @__PURE__ */ jsx29(
    TooltipPrimitive.Provider,
    {
      "data-slot": "tooltip-provider",
      delayDuration,
      ...props
    }
  );
}
function Tooltip({
  ...props
}) {
  return /* @__PURE__ */ jsx29(TooltipPrimitive.Root, { "data-slot": "tooltip", ...props });
}
var TooltipTrigger = React17.forwardRef(function TooltipTrigger2({
  ...props
}, ref) {
  return /* @__PURE__ */ jsx29(TooltipPrimitive.Trigger, { ref, "data-slot": "tooltip-trigger", ...props });
});
var TooltipContent = React17.forwardRef(function TooltipContent2({
  className,
  sideOffset = 0,
  children,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx29(TooltipPrimitive.Portal, { children: /* @__PURE__ */ jsxs19(
    TooltipPrimitive.Content,
    {
      ref,
      "data-slot": "tooltip-content",
      sideOffset,
      className: cn(
        "z-50 w-fit origin-(--radix-tooltip-content-transform-origin) animate-in rounded-field bg-foreground px-3 py-1.5 text-xs text-balance text-background fade-in-0 zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
        className
      ),
      ...props,
      children: [
        children,
        /* @__PURE__ */ jsx29(TooltipPrimitive.Arrow, { className: "z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-xs bg-foreground fill-foreground" })
      ]
    }
  ) });
});
export {
  ActionCard,
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
  Badge,
  BarChart,
  BigNumber,
  Button,
  Card,
  Checkbox,
  Chip,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  EmptyState,
  Input,
  Label,
  LineChart,
  ListRow,
  Notice,
  PaceChart,
  PageHeader,
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
  RascalLinkProvider,
  SearchPill,
  SegmentedControl,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  SelectableTile,
  Separator,
  Skeleton,
  StatTile,
  StatusLine,
  Switch,
  Textarea,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  TrendLabel,
  badgeVariants,
  barRatio,
  buttonVariants,
  chipVariants,
  cn,
  contrastRatio,
  cumulative,
  hexToLinearSrgb,
  linePath,
  noticeActionClass,
  noticeDestructiveActionClass,
  noticePrimaryActionClass,
  noticeVariants,
  oklchToLinearSrgb,
  parseOklch,
  relativeLuminance,
  seriesMax,
  tileClass,
  toneColor,
  useRascalLink
};

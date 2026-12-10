"use client";
import {
  Button,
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
  buttonVariants,
  cn
} from "./chunk-K4YYSP33.js";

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

// src/ui/account-menu.tsx
import { Check, ExternalLink, LoaderCircle, LogOut, Plus } from "lucide-react";

// src/ui/dropdown-menu.tsx
import * as React2 from "react";
import { CheckIcon, ChevronRightIcon, CircleIcon } from "lucide-react";
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui";
import { jsx as jsx2, jsxs } from "react/jsx-runtime";
function DropdownMenu({
  ...props
}) {
  return /* @__PURE__ */ jsx2(DropdownMenuPrimitive.Root, { "data-slot": "dropdown-menu", ...props });
}
function DropdownMenuPortal({
  ...props
}) {
  return /* @__PURE__ */ jsx2(DropdownMenuPrimitive.Portal, { "data-slot": "dropdown-menu-portal", ...props });
}
var DropdownMenuTrigger = React2.forwardRef(function DropdownMenuTrigger2({
  ...props
}, ref) {
  return /* @__PURE__ */ jsx2(
    DropdownMenuPrimitive.Trigger,
    {
      ref,
      "data-slot": "dropdown-menu-trigger",
      ...props
    }
  );
});
var DropdownMenuContent = React2.forwardRef(function DropdownMenuContent2({
  className,
  sideOffset = 4,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx2(DropdownMenuPrimitive.Portal, { children: /* @__PURE__ */ jsx2(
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
var DropdownMenuGroup = React2.forwardRef(function DropdownMenuGroup2({
  ...props
}, ref) {
  return /* @__PURE__ */ jsx2(DropdownMenuPrimitive.Group, { ref, "data-slot": "dropdown-menu-group", ...props });
});
var DropdownMenuItem = React2.forwardRef(function DropdownMenuItem2({
  className,
  inset,
  variant = "default",
  ...props
}, ref) {
  return /* @__PURE__ */ jsx2(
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
var DropdownMenuCheckboxItem = React2.forwardRef(function DropdownMenuCheckboxItem2({
  className,
  children,
  checked,
  ...props
}, ref) {
  return /* @__PURE__ */ jsxs(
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
        /* @__PURE__ */ jsx2("span", { className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center", children: /* @__PURE__ */ jsx2(DropdownMenuPrimitive.ItemIndicator, { children: /* @__PURE__ */ jsx2(CheckIcon, { className: "size-4" }) }) }),
        children
      ]
    }
  );
});
var DropdownMenuRadioGroup = React2.forwardRef(function DropdownMenuRadioGroup2({
  ...props
}, ref) {
  return /* @__PURE__ */ jsx2(
    DropdownMenuPrimitive.RadioGroup,
    {
      ref,
      "data-slot": "dropdown-menu-radio-group",
      ...props
    }
  );
});
var DropdownMenuRadioItem = React2.forwardRef(function DropdownMenuRadioItem2({
  className,
  children,
  ...props
}, ref) {
  return /* @__PURE__ */ jsxs(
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
        /* @__PURE__ */ jsx2("span", { className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center", children: /* @__PURE__ */ jsx2(DropdownMenuPrimitive.ItemIndicator, { children: /* @__PURE__ */ jsx2(CircleIcon, { className: "size-2 fill-current" }) }) }),
        children
      ]
    }
  );
});
var DropdownMenuLabel = React2.forwardRef(function DropdownMenuLabel2({
  className,
  inset,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx2(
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
var DropdownMenuSeparator = React2.forwardRef(function DropdownMenuSeparator2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx2(
    DropdownMenuPrimitive.Separator,
    {
      ref,
      "data-slot": "dropdown-menu-separator",
      className: cn("-mx-1 my-1 h-px bg-border", className),
      ...props
    }
  );
});
var DropdownMenuShortcut = React2.forwardRef(function DropdownMenuShortcut2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx2(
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
  return /* @__PURE__ */ jsx2(DropdownMenuPrimitive.Sub, { "data-slot": "dropdown-menu-sub", ...props });
}
var DropdownMenuSubTrigger = React2.forwardRef(function DropdownMenuSubTrigger2({
  className,
  inset,
  children,
  ...props
}, ref) {
  return /* @__PURE__ */ jsxs(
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
        /* @__PURE__ */ jsx2(ChevronRightIcon, { className: "ml-auto size-4" })
      ]
    }
  );
});
var DropdownMenuSubContent = React2.forwardRef(function DropdownMenuSubContent2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx2(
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

// src/ui/account-menu.tsx
import { Fragment, jsx as jsx3, jsxs as jsxs2 } from "react/jsx-runtime";
var ACCOUNT_MANAGE_URL = "https://id.rascalai.fi/account";
var DEFAULT_ACCOUNT_MENU_LABELS = {
  manageAccount: "Hallitse tili\xE4",
  brands: "Vaihda br\xE4ndi\xE4",
  addBrand: "Lis\xE4\xE4 br\xE4ndi",
  products: "Vaihda tuotetta",
  signOut: "Kirjaudu ulos"
};
function initial(text) {
  return (text ?? "").trim().charAt(0).toUpperCase() || "?";
}
function AccountAvatar({
  user,
  company,
  size = "md",
  className
}) {
  const dim = size === "sm" ? "size-7" : "size-8";
  const face = user.avatarUrl ? /* @__PURE__ */ jsx3("img", { src: user.avatarUrl, alt: "", className: cn(dim, "rounded-full object-cover") }) : /* @__PURE__ */ jsx3(
    "span",
    {
      className: cn(
        dim,
        "inline-flex items-center justify-center rounded-full bg-muted text-body-sm font-semibold text-foreground"
      ),
      children: initial(user.name ?? user.email)
    }
  );
  if (!company?.logoUrl) return /* @__PURE__ */ jsx3("span", { className, children: face });
  return /* @__PURE__ */ jsxs2(
    "span",
    {
      className: cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border bg-card py-0.5 pr-0.5 pl-2",
        className
      ),
      children: [
        /* @__PURE__ */ jsx3("img", { src: company.logoUrl, alt: "", className: "h-5 max-w-20 object-contain" }),
        face
      ]
    }
  );
}
function AccountMenu({
  children,
  user,
  company,
  manageAccountHref = ACCOUNT_MANAGE_URL,
  manageAccountTarget = "_blank",
  products = [],
  currentProduct,
  brands = [],
  currentBrandId,
  switchingBrandId,
  brandError,
  onSwitchBrand,
  onAddBrand,
  onSignOut,
  signOutAction,
  align = "end",
  side,
  labels: labelsProp
}) {
  const labels = { ...DEFAULT_ACCOUNT_MENU_LABELS, ...labelsProp };
  const showBrands = brands.length > 1 || brands.length > 0 && !!onAddBrand;
  return /* @__PURE__ */ jsxs2(DropdownMenu, { modal: false, children: [
    /* @__PURE__ */ jsx3(DropdownMenuTrigger, { asChild: true, children: children ?? /* @__PURE__ */ jsx3(
      "button",
      {
        type: "button",
        "data-slot": "button",
        "aria-label": user.name ?? user.email ?? "Tili",
        className: "cursor-pointer rounded-full border-0 bg-transparent p-0 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
        children: /* @__PURE__ */ jsx3(AccountAvatar, { user, company })
      }
    ) }),
    /* @__PURE__ */ jsxs2(DropdownMenuContent, { align, side, className: "w-72", children: [
      company && /* @__PURE__ */ jsxs2("div", { className: "flex items-center gap-2.5 px-2 pt-2 pb-1", children: [
        company.logoUrl ? /* @__PURE__ */ jsx3("img", { src: company.logoUrl, alt: "", className: "h-6 max-w-24 object-contain" }) : /* @__PURE__ */ jsx3("span", { className: "inline-flex size-6 items-center justify-center rounded-sm bg-muted text-caption font-semibold", children: initial(company.name) }),
        /* @__PURE__ */ jsx3("span", { className: "truncate text-body-sm font-semibold", children: company.name })
      ] }),
      /* @__PURE__ */ jsxs2("div", { className: "flex items-center gap-2.5 px-2 py-2", children: [
        /* @__PURE__ */ jsx3(AccountAvatar, { user }),
        /* @__PURE__ */ jsxs2("div", { className: "flex min-w-0 flex-col", children: [
          user.name && /* @__PURE__ */ jsx3("span", { className: "truncate text-body-sm font-medium", children: user.name }),
          user.email && /* @__PURE__ */ jsx3("span", { className: "truncate text-caption text-muted-foreground", children: user.email })
        ] })
      ] }),
      /* @__PURE__ */ jsx3(DropdownMenuItem, { asChild: true, children: /* @__PURE__ */ jsxs2(
        "a",
        {
          href: manageAccountHref,
          ...manageAccountTarget === "_blank" ? { target: "_blank", rel: "noopener noreferrer" } : {},
          children: [
            /* @__PURE__ */ jsx3(ExternalLink, { "aria-hidden": "true" }),
            labels.manageAccount
          ]
        }
      ) }),
      showBrands && /* @__PURE__ */ jsxs2(Fragment, { children: [
        /* @__PURE__ */ jsx3(DropdownMenuSeparator, {}),
        /* @__PURE__ */ jsxs2(DropdownMenuGroup, { children: [
          /* @__PURE__ */ jsx3(DropdownMenuLabel, { className: "text-caption text-muted-foreground", children: labels.brands }),
          brands.map((b) => {
            const current = b.id === currentBrandId;
            const switching = b.id === switchingBrandId;
            return /* @__PURE__ */ jsxs2(
              DropdownMenuItem,
              {
                "aria-current": current ? "true" : void 0,
                disabled: !!switchingBrandId,
                onSelect: (e) => {
                  if (current) return;
                  e.preventDefault();
                  onSwitchBrand?.(b.id);
                },
                children: [
                  b.logoUrl ? /* @__PURE__ */ jsx3("img", { src: b.logoUrl, alt: "", className: "size-5 shrink-0 rounded-sm object-contain" }) : /* @__PURE__ */ jsx3(
                    "span",
                    {
                      "aria-hidden": "true",
                      className: "inline-flex size-5 shrink-0 items-center justify-center rounded-sm bg-muted text-caption font-semibold",
                      children: initial(b.name)
                    }
                  ),
                  /* @__PURE__ */ jsx3("span", { className: "min-w-0 flex-1 truncate", children: b.name }),
                  b.tag && /* @__PURE__ */ jsx3("span", { className: "rounded-full bg-muted px-1.5 text-caption text-muted-foreground", children: b.tag }),
                  switching ? /* @__PURE__ */ jsx3(LoaderCircle, { "aria-hidden": "true", className: "animate-spin" }) : current ? /* @__PURE__ */ jsx3(Check, { "aria-hidden": "true" }) : null
                ]
              },
              b.id
            );
          }),
          onAddBrand && /* @__PURE__ */ jsxs2(DropdownMenuItem, { onSelect: () => onAddBrand(), children: [
            /* @__PURE__ */ jsx3(Plus, { "aria-hidden": "true" }),
            labels.addBrand
          ] }),
          brandError && /* @__PURE__ */ jsx3("p", { role: "alert", className: "px-2 py-1 text-caption text-destructive-strong", children: brandError })
        ] })
      ] }),
      products.length > 0 && /* @__PURE__ */ jsxs2(Fragment, { children: [
        /* @__PURE__ */ jsx3(DropdownMenuSeparator, {}),
        /* @__PURE__ */ jsxs2(DropdownMenuGroup, { children: [
          /* @__PURE__ */ jsx3(DropdownMenuLabel, { className: "text-caption text-muted-foreground", children: labels.products }),
          products.map((p) => {
            const current = p.slug === currentProduct;
            return /* @__PURE__ */ jsx3(DropdownMenuItem, { asChild: true, children: /* @__PURE__ */ jsxs2("a", { href: p.href, "aria-current": current ? "page" : void 0, children: [
              p.icon,
              /* @__PURE__ */ jsx3("span", { className: "min-w-0 flex-1 truncate", children: p.name }),
              current && /* @__PURE__ */ jsx3(Check, { "aria-hidden": "true" })
            ] }) }, p.slug);
          })
        ] })
      ] }),
      (onSignOut || signOutAction) && /* @__PURE__ */ jsxs2(Fragment, { children: [
        /* @__PURE__ */ jsx3(DropdownMenuSeparator, {}),
        signOutAction ? /* @__PURE__ */ jsx3("form", { action: signOutAction, children: /* @__PURE__ */ jsx3(DropdownMenuItem, { asChild: true, children: /* @__PURE__ */ jsxs2("button", { type: "submit", "data-slot": "button", className: "w-full", children: [
          /* @__PURE__ */ jsx3(LogOut, { "aria-hidden": "true" }),
          labels.signOut
        ] }) }) }) : /* @__PURE__ */ jsxs2(DropdownMenuItem, { onSelect: () => onSignOut?.(), children: [
          /* @__PURE__ */ jsx3(LogOut, { "aria-hidden": "true" }),
          labels.signOut
        ] })
      ] })
    ] })
  ] });
}

// src/ui/action-card.tsx
import { jsx as jsx4, jsxs as jsxs3 } from "react/jsx-runtime";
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
    return /* @__PURE__ */ jsxs3(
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
          icon && /* @__PURE__ */ jsx4(
            "span",
            {
              "aria-hidden": "true",
              className: "flex shrink-0 text-muted-foreground [&>svg]:size-4",
              children: icon
            }
          ),
          /* @__PURE__ */ jsx4("p", { className: "m-0 min-w-0 flex-1 text-body-sm text-foreground", children: title }),
          action
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxs3(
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
        icon && /* @__PURE__ */ jsx4(
          "span",
          {
            "aria-hidden": "true",
            className: "flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-primary-strong [&>svg]:size-5",
            children: icon
          }
        ),
        /* @__PURE__ */ jsxs3("div", { className: "flex min-w-0 flex-1 flex-col gap-0.5", children: [
          label && /* @__PURE__ */ jsx4("span", { className: "text-caption font-medium text-primary-strong", children: label }),
          /* @__PURE__ */ jsx4("h2", { className: "m-0 text-body font-semibold tracking-normal text-foreground", children: title }),
          description && /* @__PURE__ */ jsx4("p", { className: "m-0 text-body-sm text-muted-foreground", children: description })
        ] }),
        action && /* @__PURE__ */ jsx4("div", { className: "flex shrink-0 [&>*]:w-full sm:[&>*]:w-auto", children: action })
      ]
    }
  );
}

// src/ui/alert-dialog.tsx
import * as React3 from "react";
import { AlertDialog as AlertDialogPrimitive } from "radix-ui";
import { jsx as jsx5, jsxs as jsxs4 } from "react/jsx-runtime";
function AlertDialog({
  ...props
}) {
  return /* @__PURE__ */ jsx5(AlertDialogPrimitive.Root, { "data-slot": "alert-dialog", ...props });
}
var AlertDialogTrigger = React3.forwardRef(function AlertDialogTrigger2({
  ...props
}, ref) {
  return /* @__PURE__ */ jsx5(AlertDialogPrimitive.Trigger, { ref, "data-slot": "alert-dialog-trigger", ...props });
});
function AlertDialogPortal({
  ...props
}) {
  return /* @__PURE__ */ jsx5(AlertDialogPrimitive.Portal, { "data-slot": "alert-dialog-portal", ...props });
}
var AlertDialogOverlay = React3.forwardRef(function AlertDialogOverlay2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx5(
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
  return /* @__PURE__ */ jsxs4(AlertDialogPortal, { children: [
    /* @__PURE__ */ jsx5(AlertDialogOverlay, {}),
    /* @__PURE__ */ jsx5(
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
  return /* @__PURE__ */ jsx5(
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
  return /* @__PURE__ */ jsx5(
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
  return /* @__PURE__ */ jsx5(
    AlertDialogPrimitive.Title,
    {
      ref,
      "data-slot": "alert-dialog-title",
      className: cn(
        "text-title-sm font-semibold sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2",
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
  return /* @__PURE__ */ jsx5(
    AlertDialogPrimitive.Description,
    {
      ref,
      "data-slot": "alert-dialog-description",
      className: cn("text-body-sm text-muted-foreground", className),
      ...props
    }
  );
});
var AlertDialogMedia = React3.forwardRef(function AlertDialogMedia2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx5(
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
  return /* @__PURE__ */ jsx5(Button, { variant, size, asChild: true, children: /* @__PURE__ */ jsx5(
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
  return /* @__PURE__ */ jsx5(Button, { variant, size, asChild: true, children: /* @__PURE__ */ jsx5(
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
import { cva } from "class-variance-authority";
import { Slot } from "radix-ui";
import { jsx as jsx6 } from "react/jsx-runtime";
var badgeVariants = cva(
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
  const Comp = asChild ? Slot.Root : "span";
  return /* @__PURE__ */ jsx6(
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
import { jsx as jsx7, jsxs as jsxs5 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsxs5(
    "span",
    {
      "data-slot": "big-number",
      className: cn(
        "inline-flex flex-wrap items-baseline gap-x-1.5",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ jsx7("span", { className: cn("numeric font-semibold text-foreground", SIZE[size]), children: value }),
        of !== void 0 && of !== null && /* @__PURE__ */ jsxs5(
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
        unit && /* @__PURE__ */ jsx7("span", { className: "text-body-sm text-muted-foreground", children: unit })
      ]
    }
  );
}

// src/ui/card.tsx
import * as React4 from "react";
import { jsx as jsx8, jsxs as jsxs6 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsxs6(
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
        hasHeader && /* @__PURE__ */ jsxs6("div", { className: "flex flex-wrap items-start justify-between gap-x-4 gap-y-2", children: [
          /* @__PURE__ */ jsxs6("div", { className: "flex min-w-0 flex-1 flex-col gap-0.5", children: [
            title && /* @__PURE__ */ jsx8(
              Heading,
              {
                id: headingId,
                className: "m-0 text-body-sm font-semibold tracking-normal text-foreground sm:text-body",
                children: title
              }
            ),
            description && /* @__PURE__ */ jsx8("p", { className: "m-0 text-body-sm text-muted-foreground", children: description })
          ] }),
          action && /* @__PURE__ */ jsx8("div", { className: "flex shrink-0 items-center gap-2", children: action })
        ] }),
        children
      ]
    }
  );
}

// src/ui/chart.tsx
import { jsx as jsx9, jsxs as jsxs7 } from "react/jsx-runtime";
function toneColor(tone) {
  return tone === "muted" ? "var(--muted-foreground)" : `var(--${tone})`;
}
function Legend({ series }) {
  return /* @__PURE__ */ jsx9("ul", { className: "m-0 flex list-none flex-wrap gap-x-4 gap-y-1 p-0", children: series.map((s, i) => /* @__PURE__ */ jsxs7(
    "li",
    {
      className: "flex items-center gap-1.5 text-caption text-muted-foreground",
      children: [
        /* @__PURE__ */ jsx9("svg", { width: "16", height: "6", "aria-hidden": "true", className: "shrink-0", children: /* @__PURE__ */ jsx9(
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
  return /* @__PURE__ */ jsxs7(
    "figure",
    {
      "data-slot": "line-chart",
      className: cn("m-0 flex flex-col gap-2", className),
      ...props,
      children: [
        /* @__PURE__ */ jsx9(
          "div",
          {
            role: "img",
            "aria-label": label,
            className: "relative",
            style: { height },
            children: /* @__PURE__ */ jsxs7(
              "svg",
              {
                viewBox: "0 0 1 1",
                preserveAspectRatio: "none",
                className: "absolute inset-0 h-full w-full overflow-visible",
                "aria-hidden": "true",
                children: [
                  /* @__PURE__ */ jsx9(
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
                  series.map((s, i) => /* @__PURE__ */ jsx9(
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
        xLabels && /* @__PURE__ */ jsxs7(
          "div",
          {
            "aria-hidden": "true",
            className: "flex justify-between text-caption tabular-nums text-muted-foreground",
            children: [
              /* @__PURE__ */ jsx9("span", { children: xLabels[0] }),
              /* @__PURE__ */ jsx9("span", { children: xLabels[1] })
            ]
          }
        ),
        legend && series.length > 1 && /* @__PURE__ */ jsx9(Legend, { series })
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
  return /* @__PURE__ */ jsxs7(
    "figure",
    {
      "data-slot": "bar-chart",
      "aria-label": label,
      className: cn("m-0 flex flex-col gap-1", className),
      ...props,
      children: [
        /* @__PURE__ */ jsx9(
          "ul",
          {
            className: "m-0 flex list-none items-end gap-1.5 p-0",
            style: { height },
            children: bars.map((b) => /* @__PURE__ */ jsxs7(
              "li",
              {
                className: "flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1",
                children: [
                  /* @__PURE__ */ jsx9("span", { className: "text-caption font-medium tabular-nums text-foreground", children: b.valueLabel ?? b.value }),
                  /* @__PURE__ */ jsx9(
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
                  /* @__PURE__ */ jsx9("span", { className: "sr-only", children: b.label })
                ]
              },
              b.key
            ))
          }
        ),
        /* @__PURE__ */ jsx9(
          "div",
          {
            "aria-hidden": "true",
            className: "flex gap-1.5 border-t border-border pt-1",
            children: bars.map((b) => /* @__PURE__ */ jsx9(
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
  return /* @__PURE__ */ jsxs7(
    "figure",
    {
      "data-slot": "pace-chart",
      "aria-label": label,
      className: cn("m-0 flex flex-col gap-2", className),
      ...props,
      children: [
        /* @__PURE__ */ jsxs7("div", { className: "relative", style: { height }, children: [
          /* @__PURE__ */ jsxs7(
            "svg",
            {
              viewBox: "0 0 1 1",
              preserveAspectRatio: "none",
              className: "absolute inset-0 h-full w-full overflow-visible",
              "aria-hidden": "true",
              children: [
                /* @__PURE__ */ jsx9(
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
                /* @__PURE__ */ jsx9(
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
          markers.map((m) => /* @__PURE__ */ jsx9(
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
        legend && /* @__PURE__ */ jsx9(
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
import { CheckIcon as CheckIcon2, MinusIcon } from "lucide-react";
import { Checkbox as CheckboxPrimitive } from "radix-ui";
import { jsx as jsx10 } from "react/jsx-runtime";
var Checkbox = React5.forwardRef(function Checkbox2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx10(
    CheckboxPrimitive.Root,
    {
      ref,
      "data-slot": "checkbox",
      className: cn(
        "peer size-4 shrink-0 cursor-pointer p-0 min-h-0! min-w-0! inline-flex items-center justify-center rounded-sm border border-input shadow-xs transition-shadow outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground dark:bg-input/30 dark:aria-invalid:ring-destructive/40 dark:data-[state=checked]:bg-primary",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsx10(
        CheckboxPrimitive.Indicator,
        {
          "data-slot": "checkbox-indicator",
          className: "grid place-content-center text-current transition-none",
          children: props.checked === "indeterminate" ? /* @__PURE__ */ jsx10(MinusIcon, { className: "size-3.5" }) : /* @__PURE__ */ jsx10(CheckIcon2, { className: "size-3.5" })
        }
      )
    }
  );
});

// src/ui/chip.tsx
import { cva as cva2 } from "class-variance-authority";
import { jsxs as jsxs8 } from "react/jsx-runtime";
var chipVariants = cva2(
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
  return /* @__PURE__ */ jsxs8(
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

// src/ui/data-table.tsx
import * as React8 from "react";
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";

// src/ui/pagination.tsx
import { ChevronLeft, ChevronRight } from "lucide-react";

// src/ui/select.tsx
import * as React6 from "react";
import { CheckIcon as CheckIcon3, ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import { Select as SelectPrimitive } from "radix-ui";
import { jsx as jsx11, jsxs as jsxs9 } from "react/jsx-runtime";
function Select({
  ...props
}) {
  return /* @__PURE__ */ jsx11(SelectPrimitive.Root, { "data-slot": "select", ...props });
}
var SelectGroup = React6.forwardRef(function SelectGroup2({
  ...props
}, ref) {
  return /* @__PURE__ */ jsx11(SelectPrimitive.Group, { ref, "data-slot": "select-group", ...props });
});
var SelectValue = React6.forwardRef(function SelectValue2({
  ...props
}, ref) {
  return /* @__PURE__ */ jsx11(SelectPrimitive.Value, { ref, "data-slot": "select-value", ...props });
});
var SelectTrigger = React6.forwardRef(function SelectTrigger2({
  className,
  size = "default",
  children,
  ...props
}, ref) {
  return /* @__PURE__ */ jsxs9(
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
        /* @__PURE__ */ jsx11(SelectPrimitive.Icon, { asChild: true, children: /* @__PURE__ */ jsx11(ChevronDownIcon, { className: "size-4 opacity-50" }) })
      ]
    }
  );
});
var SelectContent = React6.forwardRef(function SelectContent2({
  className,
  children,
  position = "item-aligned",
  align = "center",
  ...props
}, ref) {
  return /* @__PURE__ */ jsx11(SelectPrimitive.Portal, { children: /* @__PURE__ */ jsxs9(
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
        /* @__PURE__ */ jsx11(SelectScrollUpButton, {}),
        /* @__PURE__ */ jsx11(
          SelectPrimitive.Viewport,
          {
            className: cn(
              "p-1",
              position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)] scroll-my-1"
            ),
            children
          }
        ),
        /* @__PURE__ */ jsx11(SelectScrollDownButton, {})
      ]
    }
  ) });
});
var SelectLabel = React6.forwardRef(function SelectLabel2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx11(
    SelectPrimitive.Label,
    {
      ref,
      "data-slot": "select-label",
      className: cn("px-2 py-1.5 text-xs text-muted-foreground", className),
      ...props
    }
  );
});
var SelectItem = React6.forwardRef(function SelectItem2({
  className,
  children,
  ...props
}, ref) {
  return /* @__PURE__ */ jsxs9(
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
        /* @__PURE__ */ jsx11(
          "span",
          {
            "data-slot": "select-item-indicator",
            className: "absolute right-2 flex size-3.5 items-center justify-center",
            children: /* @__PURE__ */ jsx11(SelectPrimitive.ItemIndicator, { children: /* @__PURE__ */ jsx11(CheckIcon3, { className: "size-4" }) })
          }
        ),
        /* @__PURE__ */ jsx11(SelectPrimitive.ItemText, { children })
      ]
    }
  );
});
var SelectSeparator = React6.forwardRef(function SelectSeparator2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx11(
    SelectPrimitive.Separator,
    {
      ref,
      "data-slot": "select-separator",
      className: cn("pointer-events-none -mx-1 my-1 h-px bg-border", className),
      ...props
    }
  );
});
var SelectScrollUpButton = React6.forwardRef(function SelectScrollUpButton2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx11(
    SelectPrimitive.ScrollUpButton,
    {
      ref,
      "data-slot": "select-scroll-up-button",
      className: cn(
        "flex cursor-default items-center justify-center py-1",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsx11(ChevronUpIcon, { className: "size-4" })
    }
  );
});
var SelectScrollDownButton = React6.forwardRef(function SelectScrollDownButton2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx11(
    SelectPrimitive.ScrollDownButton,
    {
      ref,
      "data-slot": "select-scroll-down-button",
      className: cn(
        "flex cursor-default items-center justify-center py-1",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsx11(ChevronDownIcon, { className: "size-4" })
    }
  );
});

// src/ui/pagination.tsx
import { jsx as jsx12, jsxs as jsxs10 } from "react/jsx-runtime";
var DEFAULT_PAGINATION_LABELS = {
  previous: "Edellinen",
  next: "Seuraava",
  range: (from, to, total) => `${from}\u2013${to} / ${total}`,
  page: (page) => `Sivu ${page}`,
  nav: "Sivutus",
  pageSize: "Rivej\xE4 sivulla"
};
function pageWindow(page, pageCount, max) {
  if (max <= 0 || pageCount <= 1) return [];
  if (pageCount <= max) {
    return Array.from({ length: pageCount }, (_, i) => i + 1);
  }
  const inner = Math.max(1, max - 2);
  let start = Math.max(2, page - Math.floor(inner / 2));
  const end = Math.min(pageCount - 1, start + inner - 1);
  start = Math.max(2, end - inner + 1);
  const out = [1];
  if (start > 2) out.push("gap");
  for (let p = start; p <= end; p++) out.push(p);
  if (end < pageCount - 1) out.push("gap");
  out.push(pageCount);
  return out;
}
function Pagination({
  page,
  pageSize,
  total,
  onPageChange,
  labels: labelsProp,
  maxPageButtons = 7,
  pageSizeOptions = [25, 50, 100],
  onPageSizeChange,
  className,
  ...props
}) {
  const labels = { ...DEFAULT_PAGINATION_LABELS, ...labelsProp };
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(Math.max(1, page), pageCount);
  const from = total === 0 ? 0 : (current - 1) * pageSize + 1;
  const to = Math.min(total, current * pageSize);
  const pages = pageWindow(current, pageCount, maxPageButtons);
  return /* @__PURE__ */ jsxs10(
    "nav",
    {
      "data-slot": "pagination",
      "aria-label": labels.nav,
      className: cn(
        "flex flex-wrap items-center justify-between gap-3",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ jsxs10("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsx12("span", { className: "numeric text-body-sm text-muted-foreground", children: labels.range(from, to, total) }),
          onPageSizeChange && /* @__PURE__ */ jsxs10(
            Select,
            {
              value: String(pageSize),
              onValueChange: (v) => onPageSizeChange(Number(v)),
              children: [
                /* @__PURE__ */ jsx12(
                  SelectTrigger,
                  {
                    size: "sm",
                    "aria-label": labels.pageSize,
                    className: "numeric w-auto",
                    children: /* @__PURE__ */ jsx12(SelectValue, {})
                  }
                ),
                /* @__PURE__ */ jsx12(SelectContent, { children: pageSizeOptions.map((n) => /* @__PURE__ */ jsx12(SelectItem, { value: String(n), className: "numeric", children: n }, n)) })
              ]
            }
          )
        ] }),
        pageCount > 1 && /* @__PURE__ */ jsxs10("div", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxs10(
            Button,
            {
              variant: "ghost",
              size: "sm",
              onClick: () => onPageChange(current - 1),
              disabled: current <= 1,
              "aria-label": typeof labels.previous === "string" ? labels.previous : void 0,
              children: [
                /* @__PURE__ */ jsx12(ChevronLeft, { "aria-hidden": "true" }),
                /* @__PURE__ */ jsx12("span", { className: "hidden sm:inline", children: labels.previous })
              ]
            }
          ),
          /* @__PURE__ */ jsx12("div", { className: "hidden items-center gap-1 sm:flex", children: pages.map(
            (p, i) => p === "gap" ? /* @__PURE__ */ jsx12(
              "span",
              {
                "aria-hidden": "true",
                className: "px-1 text-body-sm text-muted-foreground",
                children: "\u2026"
              },
              `gap-${i}`
            ) : /* @__PURE__ */ jsx12(
              Button,
              {
                variant: p === current ? "outline" : "ghost",
                size: "sm",
                className: "numeric min-w-8",
                "aria-label": labels.page(p),
                "aria-current": p === current ? "page" : void 0,
                onClick: () => onPageChange(p),
                children: p
              },
              p
            )
          ) }),
          /* @__PURE__ */ jsxs10(
            Button,
            {
              variant: "ghost",
              size: "sm",
              onClick: () => onPageChange(current + 1),
              disabled: current >= pageCount,
              "aria-label": typeof labels.next === "string" ? labels.next : void 0,
              children: [
                /* @__PURE__ */ jsx12("span", { className: "hidden sm:inline", children: labels.next }),
                /* @__PURE__ */ jsx12(ChevronRight, { "aria-hidden": "true" })
              ]
            }
          )
        ] })
      ]
    }
  );
}

// src/ui/skeleton.tsx
import { jsx as jsx13 } from "react/jsx-runtime";
function Skeleton({ className, ...props }) {
  return /* @__PURE__ */ jsx13(
    "div",
    {
      "data-slot": "skeleton",
      className: cn("animate-pulse rounded-md bg-accent", className),
      ...props
    }
  );
}

// src/ui/table.tsx
import * as React7 from "react";
import { jsx as jsx14 } from "react/jsx-runtime";
var Table = React7.forwardRef(
  function Table2({ className, ...props }, ref) {
    return /* @__PURE__ */ jsx14(
      "div",
      {
        "data-slot": "table-container",
        className: "relative w-full overflow-x-auto",
        children: /* @__PURE__ */ jsx14(
          "table",
          {
            ref,
            "data-slot": "table",
            className: cn("w-full caption-bottom text-body-sm", className),
            ...props
          }
        )
      }
    );
  }
);
var TableHeader = React7.forwardRef(function TableHeader2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx14(
    "thead",
    {
      ref,
      "data-slot": "table-header",
      className: cn("[&_tr]:border-b [&_tr]:border-border", className),
      ...props
    }
  );
});
var TableBody = React7.forwardRef(function TableBody2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx14(
    "tbody",
    {
      ref,
      "data-slot": "table-body",
      className: cn("[&_tr:last-child]:border-0", className),
      ...props
    }
  );
});
var TableFooter = React7.forwardRef(function TableFooter2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx14(
    "tfoot",
    {
      ref,
      "data-slot": "table-footer",
      className: cn(
        "border-t border-border bg-muted/50 font-medium [&>tr]:last:border-b-0",
        className
      ),
      ...props
    }
  );
});
var TableRow = React7.forwardRef(function TableRow2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx14(
    "tr",
    {
      ref,
      "data-slot": "table-row",
      className: cn(
        "border-b border-border transition-colors duration-150 ease-standard hover:bg-muted/50 data-[state=selected]:bg-muted",
        className
      ),
      ...props
    }
  );
});
var TableHead = React7.forwardRef(function TableHead2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx14(
    "th",
    {
      ref,
      "data-slot": "table-head",
      className: cn(
        "h-10 px-3 text-left align-middle text-caption font-medium whitespace-nowrap text-muted-foreground [&:has([role=checkbox])]:w-10 [&:has([role=checkbox])]:pr-0",
        className
      ),
      ...props
    }
  );
});
var TableCell = React7.forwardRef(function TableCell2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx14(
    "td",
    {
      ref,
      "data-slot": "table-cell",
      className: cn(
        "px-3 py-2.5 align-middle text-foreground [&:has([role=checkbox])]:pr-0",
        className
      ),
      ...props
    }
  );
});
var TableCaption = React7.forwardRef(function TableCaption2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx14(
    "caption",
    {
      ref,
      "data-slot": "table-caption",
      className: cn("mt-4 text-body-sm text-muted-foreground", className),
      ...props
    }
  );
});

// src/ui/data-table.tsx
import { jsx as jsx15, jsxs as jsxs11 } from "react/jsx-runtime";
var INTERACTIVE = 'a, button, input, select, textarea, label, [role="button"], [role="checkbox"], [role="menuitem"], [data-no-row-click]';
function isInteractiveTarget(target, row) {
  if (!(target instanceof Element)) return false;
  if (!row.contains(target)) return true;
  const hit = target.closest(INTERACTIVE);
  return hit !== null && hit !== row && row.contains(hit);
}
function DataTable({
  columns,
  data,
  getRowId,
  sorting: sortingProp,
  onSortingChange,
  page,
  pageSize,
  totalCount,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions,
  paginationLabels,
  enableSelection = false,
  selectedIds,
  onSelectionChange,
  selectAllLabel = "Valitse kaikki",
  selectRowLabel = "Valitse rivi",
  onRowClick,
  getRowClassName,
  columnOrder,
  columnVisibility,
  nowrap = false,
  stickyHeader = false,
  loading = false,
  emptyMessage = "Ei rivej\xE4.",
  className
}) {
  const manualSorting = onSortingChange !== void 0;
  const manualPagination = onPageChange !== void 0;
  const [localSorting, setLocalSorting] = React8.useState([]);
  const [localPage, setLocalPage] = React8.useState(1);
  const sorting = sortingProp ?? localSorting;
  const rowSelection = React8.useMemo(
    () => Object.fromEntries((selectedIds ?? []).map((id) => [id, true])),
    [selectedIds]
  );
  const handleSorting = (updater) => {
    const next = typeof updater === "function" ? updater(sorting) : updater;
    if (manualSorting) onSortingChange(next);
    else setLocalSorting(next);
  };
  const handleSelection = (updater) => {
    const next = typeof updater === "function" ? updater(rowSelection) : updater;
    onSelectionChange?.(Object.keys(next).filter((k) => next[k]));
  };
  const selectColumn = {
    id: "__select",
    enableSorting: false,
    header: ({ table: table2 }) => /* @__PURE__ */ jsx15(
      Checkbox,
      {
        "aria-label": selectAllLabel,
        checked: table2.getIsAllPageRowsSelected() ? true : table2.getIsSomePageRowsSelected() ? "indeterminate" : false,
        onCheckedChange: (v) => table2.toggleAllPageRowsSelected(v === true)
      }
    ),
    cell: ({ row }) => /* @__PURE__ */ jsx15(
      Checkbox,
      {
        "aria-label": selectRowLabel,
        checked: row.getIsSelected(),
        onCheckedChange: (v) => row.toggleSelected(v === true)
      }
    )
  };
  const effectivePageSize = pageSize ?? (manualPagination ? 25 : data.length);
  const clientPaginated = !manualPagination && pageSize !== void 0;
  const table = useReactTable({
    data,
    columns: enableSelection ? [selectColumn, ...columns] : columns,
    getRowId,
    state: {
      sorting,
      rowSelection,
      ...columnOrder ? { columnOrder: enableSelection ? ["__select", ...columnOrder] : columnOrder } : {},
      ...columnVisibility ? { columnVisibility } : {},
      ...clientPaginated ? { pagination: { pageIndex: localPage - 1, pageSize: effectivePageSize } } : {}
    },
    enableRowSelection: enableSelection,
    onSortingChange: handleSorting,
    onRowSelectionChange: handleSelection,
    manualSorting,
    manualPagination: !clientPaginated,
    getCoreRowModel: getCoreRowModel(),
    ...manualSorting ? {} : { getSortedRowModel: getSortedRowModel() },
    ...clientPaginated ? { getPaginationRowModel: getPaginationRowModel() } : {}
  });
  const rows = table.getRowModel().rows;
  const columnCount = table.getVisibleLeafColumns().length;
  const total = totalCount ?? data.length;
  const currentPage = manualPagination ? page ?? 1 : localPage;
  const showPagination = (manualPagination || clientPaginated) && total > 0;
  return /* @__PURE__ */ jsxs11("div", { "data-slot": "data-table", className: cn("flex flex-col gap-3", className), children: [
    /* @__PURE__ */ jsxs11(Table, { className: cn(nowrap && "[&_td]:whitespace-nowrap"), children: [
      /* @__PURE__ */ jsx15(
        TableHeader,
        {
          className: cn(stickyHeader && "sticky top-0 z-10 bg-card"),
          children: table.getHeaderGroups().map((group) => /* @__PURE__ */ jsx15(TableRow, { className: "hover:bg-transparent", children: group.headers.map((header) => {
            const canSort = header.column.getCanSort();
            const dir = header.column.getIsSorted();
            const label = header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext());
            return /* @__PURE__ */ jsx15(
              TableHead,
              {
                "aria-sort": dir === "asc" ? "ascending" : dir === "desc" ? "descending" : canSort ? "none" : void 0,
                className: header.column.columnDef.meta?.headerClassName,
                children: canSort ? /* @__PURE__ */ jsxs11(
                  "button",
                  {
                    type: "button",
                    "data-slot": "button",
                    onClick: header.column.getToggleSortingHandler(),
                    className: "-mx-1 inline-flex cursor-pointer items-center gap-1 rounded-field border-0 bg-transparent px-1 py-0.5 font-medium text-inherit outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50",
                    children: [
                      label,
                      dir === "asc" ? /* @__PURE__ */ jsx15(ArrowUp, { "aria-hidden": "true", className: "size-3.5" }) : dir === "desc" ? /* @__PURE__ */ jsx15(ArrowDown, { "aria-hidden": "true", className: "size-3.5" }) : /* @__PURE__ */ jsx15(
                        ArrowUpDown,
                        {
                          "aria-hidden": "true",
                          className: "size-3.5 opacity-50"
                        }
                      )
                    ]
                  }
                ) : label
              },
              header.id
            );
          }) }, group.id))
        }
      ),
      /* @__PURE__ */ jsx15(TableBody, { children: loading ? Array.from({ length: Math.min(effectivePageSize || 5, 8) }, (_, i) => /* @__PURE__ */ jsx15(TableRow, { className: "hover:bg-transparent", children: Array.from({ length: columnCount }, (_2, j) => /* @__PURE__ */ jsx15(TableCell, { children: /* @__PURE__ */ jsx15(Skeleton, { className: "h-4 w-full max-w-40" }) }, j)) }, `s${i}`)) : rows.length === 0 ? /* @__PURE__ */ jsx15(TableRow, { className: "hover:bg-transparent", children: /* @__PURE__ */ jsx15(
        TableCell,
        {
          colSpan: columnCount,
          className: "h-24 text-center text-muted-foreground",
          children: emptyMessage
        }
      ) }) : rows.map((row) => /* @__PURE__ */ jsx15(
        TableRow,
        {
          "data-state": row.getIsSelected() ? "selected" : void 0,
          onClick: onRowClick ? (e) => {
            if (isInteractiveTarget(e.target, e.currentTarget)) return;
            onRowClick(row.original);
          } : void 0,
          className: cn(
            onRowClick && "cursor-pointer",
            getRowClassName?.(row.original)
          ),
          children: row.getVisibleCells().map((cell) => /* @__PURE__ */ jsx15(
            TableCell,
            {
              className: cell.column.columnDef.meta?.cellClassName,
              children: flexRender(cell.column.columnDef.cell, cell.getContext())
            },
            cell.id
          ))
        },
        row.id
      )) })
    ] }),
    showPagination && /* @__PURE__ */ jsx15(
      Pagination,
      {
        page: currentPage,
        pageSize: effectivePageSize,
        total,
        labels: paginationLabels,
        pageSizeOptions,
        onPageSizeChange,
        onPageChange: (p) => manualPagination ? onPageChange(p) : setLocalPage(p)
      }
    )
  ] });
}

// src/ui/empty-state.tsx
import { jsx as jsx16, jsxs as jsxs12 } from "react/jsx-runtime";
function EmptyState({
  icon,
  title,
  description,
  action,
  density = "default",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs12(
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
        icon && /* @__PURE__ */ jsx16(
          "span",
          {
            "aria-hidden": "true",
            className: "mb-1 flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground [&>svg]:size-5",
            children: icon
          }
        ),
        /* @__PURE__ */ jsx16("p", { className: "m-0 text-body font-semibold text-foreground", children: title }),
        description && /* @__PURE__ */ jsx16("p", { className: "m-0 max-w-md text-body-sm text-muted-foreground", children: description }),
        action && /* @__PURE__ */ jsx16("div", { className: "mt-2", children: action })
      ]
    }
  );
}

// src/ui/input.tsx
import * as React9 from "react";
import { jsx as jsx17 } from "react/jsx-runtime";
var Input = React9.forwardRef(function Input2({ className, type, ...props }, ref) {
  return /* @__PURE__ */ jsx17(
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
import * as React10 from "react";
import { Label as LabelPrimitive } from "radix-ui";
import { jsx as jsx18 } from "react/jsx-runtime";
var Label = React10.forwardRef(function Label2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx18(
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
import { Fragment as Fragment2, jsx as jsx19, jsxs as jsxs13 } from "react/jsx-runtime";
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
  const body = /* @__PURE__ */ jsxs13(Fragment2, { children: [
    leading && /* @__PURE__ */ jsx19(
      "span",
      {
        "aria-hidden": "true",
        className: "flex shrink-0 self-start pt-0.5 text-primary-strong [&>svg]:size-4",
        children: leading
      }
    ),
    /* @__PURE__ */ jsxs13("span", { className: "flex min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ jsxs13("span", { className: "flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1", children: [
        /* @__PURE__ */ jsx19(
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
      description && /* @__PURE__ */ jsx19(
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
    trailing && /* @__PURE__ */ jsx19("span", { className: "shrink-0 text-body-sm", children: trailing })
  ] });
  const pad = density === "compact" ? "gap-2.5 py-1" : "gap-3 py-2.5";
  const hit = cn(
    "flex min-w-0 flex-1 items-center rounded-field border-0 bg-transparent px-2 text-left text-foreground no-underline",
    "transition-colors duration-150 ease-standard hover:bg-muted",
    "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
    selected && "bg-muted",
    pad
  );
  return /* @__PURE__ */ jsxs13(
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
        href ? /* @__PURE__ */ jsx19(
          Link,
          {
            href,
            className: hit,
            "aria-current": selected ? "true" : void 0,
            children: body
          }
        ) : onSelect ? /* @__PURE__ */ jsx19(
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
        action && /* @__PURE__ */ jsx19("span", { className: "flex shrink-0 items-center gap-1.5", children: action })
      ]
    }
  );
}

// src/ui/notice.tsx
import * as React11 from "react";
import { cva as cva3 } from "class-variance-authority";
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from "lucide-react";
import { jsx as jsx20, jsxs as jsxs14 } from "react/jsx-runtime";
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
var noticeVariants = cva3(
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
  return /* @__PURE__ */ jsxs14(
    "div",
    {
      "data-slot": "notice",
      "data-tone": tone,
      className: cn(noticeVariants({ surface, size }), className),
      ...props,
      children: [
        React11.isValidElement(Icon) ? Icon : Icon ? /* @__PURE__ */ jsx20(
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
        /* @__PURE__ */ jsxs14("div", { className: "flex min-w-0 flex-1 flex-col gap-1", children: [
          title ? /* @__PURE__ */ jsx20("p", { className: "m-0 font-medium text-foreground", children: title }) : null,
          hasBody ? /* @__PURE__ */ jsx20(
            "div",
            {
              className: cn(
                "min-w-0 [&_p]:m-0",
                title ? "text-muted-foreground" : "text-foreground"
              ),
              children
            }
          ) : null,
          action ? /* @__PURE__ */ jsx20("div", { className: "mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-2", children: action }) : null
        ] }),
        onDismiss ? /* @__PURE__ */ jsx20(
          "button",
          {
            type: "button",
            onClick: onDismiss,
            "aria-label": dismissLabel,
            className: "-mt-0.5 -mr-1.5 inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md border-0 bg-transparent p-0 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
            children: /* @__PURE__ */ jsx20(X, { "aria-hidden": "true", className: "size-4 shrink-0" })
          }
        ) : null
      ]
    }
  );
}

// src/ui/notification-bell.tsx
import * as React13 from "react";
import { Bell, BellRing, X as X2 } from "lucide-react";

// src/ui/popover.tsx
import * as React12 from "react";
import { Popover as PopoverPrimitive } from "radix-ui";
import { jsx as jsx21 } from "react/jsx-runtime";
function Popover({
  ...props
}) {
  return /* @__PURE__ */ jsx21(PopoverPrimitive.Root, { "data-slot": "popover", ...props });
}
var PopoverTrigger = React12.forwardRef(function PopoverTrigger2({
  ...props
}, ref) {
  return /* @__PURE__ */ jsx21(PopoverPrimitive.Trigger, { ref, "data-slot": "popover-trigger", ...props });
});
var PopoverContent = React12.forwardRef(function PopoverContent2({
  className,
  align = "center",
  sideOffset = 4,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx21(PopoverPrimitive.Portal, { children: /* @__PURE__ */ jsx21(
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
var PopoverAnchor = React12.forwardRef(function PopoverAnchor2({
  ...props
}, ref) {
  return /* @__PURE__ */ jsx21(PopoverPrimitive.Anchor, { ref, "data-slot": "popover-anchor", ...props });
});
var PopoverHeader = React12.forwardRef(function PopoverHeader2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx21(
    "div",
    {
      ref,
      "data-slot": "popover-header",
      className: cn("flex flex-col gap-1 text-sm", className),
      ...props
    }
  );
});
var PopoverTitle = React12.forwardRef(function PopoverTitle2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx21(
    "div",
    {
      ref,
      "data-slot": "popover-title",
      className: cn("font-medium", className),
      ...props
    }
  );
});
var PopoverDescription = React12.forwardRef(function PopoverDescription2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx21(
    "p",
    {
      ref,
      "data-slot": "popover-description",
      className: cn("text-muted-foreground", className),
      ...props
    }
  );
});

// src/ui/notification-bell.tsx
import { jsx as jsx22, jsxs as jsxs15 } from "react/jsx-runtime";
var DEFAULT_NOTIFICATION_LABELS = {
  title: "Ilmoitukset",
  bell: (n) => n > 0 ? `Ilmoitukset, ${n} lukematonta` : "Ilmoitukset",
  empty: "Ei uusia ilmoituksia.",
  markAllRead: "Merkitse kaikki luetuiksi",
  dismiss: "Poista ilmoitus",
  loading: "Ladataan\u2026"
};
function formatRelativeTime(date, now = /* @__PURE__ */ new Date()) {
  const sec = Math.round((now.getTime() - date.getTime()) / 1e3);
  if (sec < 60) return "juuri nyt";
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min} min sitten`;
  const h = Math.floor(min / 60);
  if (h < 24) return `${h} t sitten`;
  const d = Math.floor(h / 24);
  if (d < 7) return `${d} pv sitten`;
  return formatNotificationDate(date);
}
function formatNotificationDate(date) {
  return date.toLocaleString("fi-FI", {
    day: "numeric",
    month: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function NotificationBell({
  items,
  unreadCount,
  onOpenItem,
  onDismiss,
  onMarkAllRead,
  open: openProp,
  onOpenChange,
  tone = "default",
  side = "bottom",
  align = "end",
  labels: labelsProp,
  formatDate = (d) => formatRelativeTime(d),
  loading = false,
  error,
  className
}) {
  const labels = { ...DEFAULT_NOTIFICATION_LABELS, ...labelsProp };
  const Link = useRascalLink();
  const [localOpen, setLocalOpen] = React13.useState(false);
  const open = openProp ?? localOpen;
  const setOpen = (next) => {
    if (openProp === void 0) setLocalOpen(next);
    onOpenChange?.(next);
  };
  const Icon = unreadCount > 0 ? BellRing : Bell;
  return /* @__PURE__ */ jsxs15(Popover, { open, onOpenChange: setOpen, children: [
    /* @__PURE__ */ jsx22(PopoverTrigger, { asChild: true, children: /* @__PURE__ */ jsxs15(
      "button",
      {
        type: "button",
        "data-slot": "button",
        "data-notification-bell": "",
        "aria-label": labels.bell(unreadCount),
        className: cn(
          "relative inline-flex size-8 cursor-pointer items-center justify-center rounded-field border-0 bg-transparent outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50",
          tone === "sidebar" ? "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground",
          className
        ),
        children: [
          /* @__PURE__ */ jsx22(Icon, { "aria-hidden": "true", className: "size-[18px]" }),
          unreadCount > 0 && /* @__PURE__ */ jsx22(
            "span",
            {
              "aria-hidden": "true",
              className: "numeric absolute -top-0.5 -right-0.5 min-w-4 rounded-full bg-primary px-1 text-center text-caption leading-4 font-semibold text-primary-foreground",
              children: unreadCount > 99 ? "99+" : unreadCount
            }
          )
        ]
      }
    ) }),
    /* @__PURE__ */ jsxs15(PopoverContent, { side, align, className: "w-80 p-0", children: [
      /* @__PURE__ */ jsxs15("div", { className: "flex items-center justify-between gap-2 border-b border-border px-3 py-2", children: [
        /* @__PURE__ */ jsx22("span", { className: "text-body-sm font-semibold", children: labels.title }),
        onMarkAllRead && unreadCount > 0 && /* @__PURE__ */ jsx22(
          "button",
          {
            type: "button",
            "data-slot": "button",
            onClick: onMarkAllRead,
            className: "cursor-pointer rounded-sm border-0 bg-transparent px-1 text-caption font-medium text-primary-strong outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/50",
            children: labels.markAllRead
          }
        )
      ] }),
      error ? /* @__PURE__ */ jsx22("p", { role: "alert", className: "px-3 py-8 text-center text-body-sm text-destructive-strong", children: error }) : loading && items.length === 0 ? /* @__PURE__ */ jsx22("p", { "aria-busy": "true", className: "px-3 py-8 text-center text-body-sm text-muted-foreground", children: labels.loading }) : items.length === 0 ? /* @__PURE__ */ jsx22("p", { className: "px-3 py-8 text-center text-body-sm text-muted-foreground", children: labels.empty }) : /* @__PURE__ */ jsx22("ul", { className: "max-h-80 overflow-y-auto py-1", children: items.map((item) => {
        const date = item.createdAt instanceof Date ? item.createdAt : new Date(item.createdAt);
        const select = () => {
          onOpenItem?.(item);
          setOpen(false);
        };
        const title = /* @__PURE__ */ jsx22("span", { className: "text-body-sm font-medium text-foreground", children: item.title });
        return /* @__PURE__ */ jsxs15(
          "li",
          {
            "data-read": item.read ? "true" : "false",
            className: cn(
              "group/notification relative flex gap-2 px-3 py-2",
              !item.read && "bg-muted/50"
            ),
            children: [
              /* @__PURE__ */ jsx22("span", { "aria-hidden": "true", className: "flex w-4 shrink-0 justify-center pt-0.5", children: item.icon ? /* @__PURE__ */ jsx22(
                "span",
                {
                  className: cn(
                    "[&_svg]:size-4",
                    item.read ? "text-muted-foreground" : "text-primary-strong"
                  ),
                  children: item.icon
                }
              ) : !item.read && /* @__PURE__ */ jsx22("span", { className: "mt-1 size-2 rounded-full bg-primary" }) }),
              /* @__PURE__ */ jsxs15("div", { className: "flex min-w-0 flex-1 flex-col gap-0.5", children: [
                item.href ? /* @__PURE__ */ jsx22(
                  Link,
                  {
                    href: item.href,
                    onClick: select,
                    className: "no-underline outline-none after:absolute after:inset-0 focus-visible:underline",
                    children: title
                  }
                ) : /* @__PURE__ */ jsx22(
                  "button",
                  {
                    type: "button",
                    "data-slot": "button",
                    onClick: select,
                    className: "cursor-pointer border-0 bg-transparent p-0 text-left outline-none after:absolute after:inset-0 focus-visible:underline",
                    children: title
                  }
                ),
                item.body && /* @__PURE__ */ jsx22("span", { className: "text-body-sm text-muted-foreground", children: item.body }),
                /* @__PURE__ */ jsx22(
                  "time",
                  {
                    dateTime: date.toISOString(),
                    className: "numeric text-caption text-muted-foreground",
                    children: formatDate(date)
                  }
                )
              ] }),
              onDismiss && /* @__PURE__ */ jsx22(
                "button",
                {
                  type: "button",
                  "data-slot": "button",
                  "aria-label": labels.dismiss,
                  onClick: () => onDismiss(item),
                  className: "relative z-10 inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-muted-foreground opacity-60 outline-none hover:bg-muted hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring/50",
                  children: /* @__PURE__ */ jsx22(X2, { "aria-hidden": "true", className: "size-3.5" })
                }
              )
            ]
          },
          item.id
        );
      }) })
    ] })
  ] });
}

// src/ui/page-container.tsx
import * as React14 from "react";
import { jsx as jsx23 } from "react/jsx-runtime";
var PAGE_WIDTH_CLASS = {
  narrow: "max-w-page-narrow",
  compact: "max-w-page-compact",
  default: "max-w-page",
  wide: "max-w-page-wide",
  full: "max-w-page-full"
};
var PageContainer = React14.forwardRef(
  function PageContainer2({ width = "default", className, ...props }, ref) {
    return /* @__PURE__ */ jsx23(
      "div",
      {
        ref,
        "data-slot": "page-container",
        "data-width": width,
        className: cn("mx-auto w-full", PAGE_WIDTH_CLASS[width], className),
        ...props
      }
    );
  }
);

// src/ui/page-header.tsx
import { Search } from "lucide-react";
import { jsx as jsx24, jsxs as jsxs16 } from "react/jsx-runtime";
function PageHeader({
  label,
  title,
  description,
  actions,
  search,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs16(
    "header",
    {
      "data-slot": "page-header",
      className: cn("flex flex-col gap-3", className),
      ...props,
      children: [
        (search || actions) && /* @__PURE__ */ jsxs16("div", { className: "flex flex-wrap items-center justify-between gap-3 sm:order-none", children: [
          /* @__PURE__ */ jsx24("span", { className: "text-body-sm font-medium text-muted-foreground", children: label }),
          /* @__PURE__ */ jsxs16("div", { className: "flex flex-wrap items-center gap-2", children: [
            search,
            actions
          ] })
        ] }),
        !search && !actions && /* @__PURE__ */ jsx24("span", { className: "text-body-sm font-medium text-muted-foreground", children: label }),
        /* @__PURE__ */ jsxs16("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ jsx24("h1", { className: "m-0 max-w-4xl text-title font-semibold tracking-tight text-foreground sm:text-headline", children: title }),
          description && /* @__PURE__ */ jsx24("p", { className: "m-0 max-w-3xl text-body text-muted-foreground", children: description })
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
  return /* @__PURE__ */ jsxs16(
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
        /* @__PURE__ */ jsx24(Search, { "aria-hidden": "true", className: "size-4" }),
        /* @__PURE__ */ jsx24("span", { children: label }),
        /* @__PURE__ */ jsx24("kbd", { className: "numeric rounded-sm border border-border bg-muted px-1 text-caption text-muted-foreground", children: shortcut })
      ]
    }
  );
}

// src/ui/search-input.tsx
import * as React15 from "react";
import { Search as Search2, X as X3 } from "lucide-react";
import { jsx as jsx25, jsxs as jsxs17 } from "react/jsx-runtime";
var SearchInput = React15.forwardRef(
  function SearchInput2({
    className,
    value,
    defaultValue,
    onChange,
    onValueChange,
    debounceMs = 0,
    onKeyDown,
    clearLabel = "Tyhjenn\xE4 haku",
    size = "md",
    placeholder = "Hae",
    ...props
  }, forwardedRef) {
    const innerRef = React15.useRef(null);
    const [text, setText] = React15.useState(String(value ?? defaultValue ?? ""));
    React15.useEffect(() => {
      if (value !== void 0) setText(String(value ?? ""));
    }, [value]);
    const current = text;
    const setRefs = (el) => {
      innerRef.current = el;
      if (typeof forwardedRef === "function") forwardedRef(el);
      else if (forwardedRef) forwardedRef.current = el;
    };
    const timer = React15.useRef(null);
    React15.useEffect(
      () => () => {
        if (timer.current) clearTimeout(timer.current);
      },
      []
    );
    const update = (next) => {
      setText(next);
      if (!onValueChange) return;
      if (timer.current) clearTimeout(timer.current);
      if (debounceMs > 0 && next !== "") {
        timer.current = setTimeout(() => onValueChange(next), debounceMs);
      } else {
        onValueChange(next);
      }
    };
    return /* @__PURE__ */ jsxs17(
      "div",
      {
        "data-slot": "search-input",
        className: cn("relative w-full min-w-0", className),
        children: [
          /* @__PURE__ */ jsx25(
            Search2,
            {
              "aria-hidden": "true",
              className: "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            }
          ),
          /* @__PURE__ */ jsx25(
            "input",
            {
              ref: setRefs,
              type: "search",
              value: current,
              placeholder,
              onChange: (e) => {
                onChange?.(e);
                update(e.target.value);
              },
              onKeyDown: (e) => {
                onKeyDown?.(e);
                if (e.key === "Escape" && current) {
                  e.preventDefault();
                  update("");
                }
              },
              className: cn(
                "w-full min-w-0 rounded-field border border-input bg-card pr-9 pl-9 text-body-sm shadow-xs outline-none transition-[color,box-shadow]",
                "placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
                "disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30",
                "[&::-webkit-search-cancel-button]:appearance-none",
                size === "sm" ? "h-8" : "h-9"
              ),
              ...props
            }
          ),
          current && /* @__PURE__ */ jsx25(
            "button",
            {
              type: "button",
              "data-slot": "button",
              "aria-label": clearLabel,
              onClick: () => {
                update("");
                innerRef.current?.focus();
              },
              className: "absolute top-1/2 right-1.5 inline-flex size-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50",
              children: /* @__PURE__ */ jsx25(X3, { "aria-hidden": "true", className: "size-3.5" })
            }
          )
        ]
      }
    );
  }
);

// src/ui/segmented-control.tsx
import * as React16 from "react";
import { jsx as jsx26, jsxs as jsxs18 } from "react/jsx-runtime";
function SegmentedControl({
  options,
  value,
  onChange,
  size = "md",
  className,
  "aria-label": ariaLabel
}) {
  const refs = React16.useRef([]);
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
  return /* @__PURE__ */ jsx26(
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
        return /* @__PURE__ */ jsxs18(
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

// src/ui/selectable-tile.tsx
import { jsx as jsx27 } from "react/jsx-runtime";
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
    return /* @__PURE__ */ jsx27(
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
  return /* @__PURE__ */ jsx27(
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
import { jsx as jsx28 } from "react/jsx-runtime";
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  return /* @__PURE__ */ jsx28(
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

// src/ui/sheet.tsx
import * as React17 from "react";
import { XIcon } from "lucide-react";
import { Dialog as SheetPrimitive } from "radix-ui";
import { jsx as jsx29, jsxs as jsxs19 } from "react/jsx-runtime";
function Sheet(props) {
  return /* @__PURE__ */ jsx29(SheetPrimitive.Root, { "data-slot": "sheet", ...props });
}
var SheetTrigger = React17.forwardRef(function SheetTrigger2(props, ref) {
  return /* @__PURE__ */ jsx29(SheetPrimitive.Trigger, { ref, "data-slot": "sheet-trigger", ...props });
});
var SheetClose = React17.forwardRef(function SheetClose2(props, ref) {
  return /* @__PURE__ */ jsx29(SheetPrimitive.Close, { ref, "data-slot": "sheet-close", ...props });
});
var SheetOverlay = React17.forwardRef(function SheetOverlay2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx29(
    SheetPrimitive.Overlay,
    {
      ref,
      "data-slot": "sheet-overlay",
      className: cn(
        "fixed inset-0 z-50 bg-black/50 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0",
        className
      ),
      ...props
    }
  );
});
var sideClass = {
  right: "inset-y-0 right-0 h-full w-full border-l sm:max-w-md data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right",
  left: "inset-y-0 left-0 h-full w-full border-r sm:max-w-md data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left",
  bottom: "inset-x-0 bottom-0 max-h-[85dvh] rounded-t-card border-t pb-[env(safe-area-inset-bottom)] data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom"
};
var SheetContent = React17.forwardRef(function SheetContent2({
  className,
  children,
  side = "right",
  showCloseButton = true,
  showHandle,
  closeLabel = "Sulje",
  overlayClassName,
  ...props
}, ref) {
  const handle = showHandle ?? side === "bottom";
  return /* @__PURE__ */ jsxs19(SheetPrimitive.Portal, { children: [
    /* @__PURE__ */ jsx29(SheetOverlay, { className: overlayClassName }),
    /* @__PURE__ */ jsxs19(
      SheetPrimitive.Content,
      {
        ref,
        "data-slot": "sheet-content",
        "data-side": side,
        className: cn(
          "fixed z-50 flex flex-col gap-4 overflow-y-auto border-border bg-background shadow-overlay outline-none",
          "transition ease-standard data-[state=closed]:animate-out data-[state=closed]:duration-200 data-[state=open]:animate-in data-[state=open]:duration-300",
          sideClass[side],
          className
        ),
        ...props,
        children: [
          handle && /* @__PURE__ */ jsx29(
            "div",
            {
              "aria-hidden": "true",
              className: "mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-border"
            }
          ),
          children,
          showCloseButton && /* @__PURE__ */ jsx29(
            SheetPrimitive.Close,
            {
              "data-slot": "sheet-close",
              "aria-label": closeLabel,
              className: "absolute top-3 right-3 inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50",
              children: /* @__PURE__ */ jsx29(XIcon, { "aria-hidden": "true", className: "size-4" })
            }
          )
        ]
      }
    )
  ] });
});
function SheetHeader({ className, ...props }) {
  return /* @__PURE__ */ jsx29(
    "div",
    {
      "data-slot": "sheet-header",
      className: cn("flex flex-col gap-1 px-5 pt-4 pr-12", className),
      ...props
    }
  );
}
function SheetBody({ className, ...props }) {
  return /* @__PURE__ */ jsx29(
    "div",
    {
      "data-slot": "sheet-body",
      className: cn("flex-1 px-5", className),
      ...props
    }
  );
}
function SheetFooter({ className, ...props }) {
  return /* @__PURE__ */ jsx29(
    "div",
    {
      "data-slot": "sheet-footer",
      className: cn(
        "mt-auto flex flex-col-reverse gap-2 border-t border-border px-5 py-4 sm:flex-row sm:justify-end",
        className
      ),
      ...props
    }
  );
}
var SheetTitle = React17.forwardRef(function SheetTitle2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx29(
    SheetPrimitive.Title,
    {
      ref,
      "data-slot": "sheet-title",
      className: cn("text-title-sm font-semibold text-foreground", className),
      ...props
    }
  );
});
var SheetDescription = React17.forwardRef(function SheetDescription2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx29(
    SheetPrimitive.Description,
    {
      ref,
      "data-slot": "sheet-description",
      className: cn("text-body-sm text-muted-foreground", className),
      ...props
    }
  );
});

// src/ui/sidebar.tsx
import * as React19 from "react";
import { ChevronDown, PanelLeftClose, PanelLeftOpen } from "lucide-react";

// src/ui/tooltip.tsx
import * as React18 from "react";
import { Tooltip as TooltipPrimitive } from "radix-ui";
import { jsx as jsx30, jsxs as jsxs20 } from "react/jsx-runtime";
function TooltipProvider({
  delayDuration = 0,
  ...props
}) {
  return /* @__PURE__ */ jsx30(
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
  return /* @__PURE__ */ jsx30(TooltipPrimitive.Root, { "data-slot": "tooltip", ...props });
}
var TooltipTrigger = React18.forwardRef(function TooltipTrigger2({
  ...props
}, ref) {
  return /* @__PURE__ */ jsx30(TooltipPrimitive.Trigger, { ref, "data-slot": "tooltip-trigger", ...props });
});
var TooltipContent = React18.forwardRef(function TooltipContent2({
  className,
  sideOffset = 0,
  children,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx30(TooltipPrimitive.Portal, { children: /* @__PURE__ */ jsxs20(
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
        /* @__PURE__ */ jsx30(TooltipPrimitive.Arrow, { className: "z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-xs bg-foreground fill-foreground" })
      ]
    }
  ) });
});

// src/ui/sidebar.tsx
import { Fragment as Fragment3, jsx as jsx31, jsxs as jsxs21 } from "react/jsx-runtime";
var SIDEBAR_WIDTH_COLLAPSED = 70;
var SIDEBAR_WIDTH_EXPANDED = 240;
function isActivePath(pathname, href, options = {}) {
  const clean = (p) => p.length > 1 ? p.replace(/\/+$/, "") : p;
  const path = clean(pathname.split(/[?#]/)[0] ?? "");
  const candidates = [href, ...options.matchPaths ?? []].map(
    (h) => clean(h.split(/[?#]/)[0] ?? "")
  );
  return candidates.some(
    (c) => c === "/" || options.exact ? path === c : path === c || path.startsWith(`${c}/`)
  );
}
function bestActiveHref(pathname, hrefs) {
  let best = null;
  let bestScore = -1;
  const path = pathname.split(/[?#]/)[0] ?? "";
  for (const href of hrefs) {
    const base = href.split(/[?#]/)[0] ?? "";
    if (!isActivePath(path, base)) continue;
    const score = base === path ? 1e4 : base.length;
    if (score > bestScore) {
      best = href;
      bestScore = score;
    }
  }
  return best;
}
var SidebarContext = React19.createContext(null);
function useSidebar() {
  const ctx = React19.useContext(SidebarContext);
  if (!ctx) throw new Error("useSidebar: SidebarProvider puuttuu");
  return ctx;
}
function readStored(key, fallback) {
  if (!key || typeof window === "undefined") return fallback;
  try {
    const v = window.localStorage.getItem(key);
    return v === null ? fallback : v === "true";
  } catch {
    return fallback;
  }
}
function SidebarProvider({
  children,
  expand = "toggle",
  defaultCollapsed = expand === "hover",
  storageKey,
  visible = true,
  cssVar = true
}) {
  const [pinnedCollapsed, setPinned] = React19.useState(
    expand === "hover" ? true : defaultCollapsed
  );
  React19.useEffect(() => {
    if (expand === "hover" || !storageKey) return;
    setPinned(readStored(storageKey, defaultCollapsed));
  }, [expand, storageKey, defaultCollapsed]);
  const [hovered, setHovered] = React19.useState(false);
  const [held, holdOpen] = React19.useState(false);
  const collapsed = held ? false : expand === "hover" ? !hovered : pinnedCollapsed;
  const setPinnedCollapsed = React19.useCallback(
    (next) => {
      setPinned(next);
      if (storageKey) {
        try {
          window.localStorage.setItem(storageKey, String(next));
        } catch {
        }
      }
    },
    [storageKey]
  );
  React19.useEffect(() => {
    if (!cssVar) return;
    const reserved = !visible ? 0 : expand === "hover" || collapsed ? SIDEBAR_WIDTH_COLLAPSED : SIDEBAR_WIDTH_EXPANDED;
    document.documentElement.style.setProperty("--sidebar-width", `${reserved}px`);
  }, [collapsed, expand, visible, cssVar]);
  const value = React19.useMemo(
    () => ({
      collapsed,
      pinnedCollapsed,
      setPinnedCollapsed,
      toggle: () => setPinnedCollapsed(!pinnedCollapsed),
      expand,
      setHovered,
      holdOpen
    }),
    [collapsed, pinnedCollapsed, setPinnedCollapsed, expand]
  );
  return /* @__PURE__ */ jsx31(SidebarContext.Provider, { value, children: /* @__PURE__ */ jsx31(TooltipProvider, { delayDuration: 150, children }) });
}
function Sidebar({ className, children, ...props }) {
  const { collapsed, expand, setHovered } = useSidebar();
  return /* @__PURE__ */ jsx31(
    "aside",
    {
      "data-slot": "sidebar",
      "data-collapsed": collapsed ? "true" : "false",
      onMouseEnter: expand === "hover" ? () => setHovered(true) : void 0,
      onMouseLeave: expand === "hover" ? () => setHovered(false) : void 0,
      className: cn(
        "group/sidebar fixed inset-y-0 left-0 z-40 hidden flex-col overflow-hidden border-r border-sidebar-border bg-sidebar text-sidebar-foreground md:flex",
        "transition-[width] duration-200 ease-standard",
        collapsed ? "w-[70px]" : "w-[240px]",
        expand === "hover" && !collapsed && "shadow-overlay",
        className
      ),
      ...props,
      children
    }
  );
}
function SidebarHeader({ className, ...props }) {
  return /* @__PURE__ */ jsx31(
    "div",
    {
      "data-slot": "sidebar-header",
      className: cn("flex shrink-0 flex-col gap-2 p-3", className),
      ...props
    }
  );
}
function SidebarContent({ className, ...props }) {
  return /* @__PURE__ */ jsx31(
    "nav",
    {
      "data-slot": "sidebar-content",
      className: cn(
        "flex min-h-0 flex-1 flex-col gap-1 overflow-x-hidden overflow-y-auto px-3 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className
      ),
      ...props
    }
  );
}
function SidebarFooter({ className, ...props }) {
  return /* @__PURE__ */ jsx31(
    "div",
    {
      "data-slot": "sidebar-footer",
      className: cn(
        "flex shrink-0 flex-col gap-1 border-t border-sidebar-border p-3",
        className
      ),
      ...props
    }
  );
}
function SidebarSection({
  title,
  collapsible = false,
  open: openProp,
  defaultOpen = true,
  onOpenChange,
  className,
  children,
  ...props
}) {
  const { collapsed } = useSidebar();
  const [localOpen, setLocalOpen] = React19.useState(defaultOpen);
  const open = openProp ?? localOpen;
  const id = React19.useId();
  const setOpen = (next) => {
    if (openProp === void 0) setLocalOpen(next);
    onOpenChange?.(next);
  };
  const showItems = collapsed || !collapsible || open;
  return /* @__PURE__ */ jsxs21(
    "div",
    {
      "data-slot": "sidebar-section",
      role: "group",
      "aria-label": typeof title === "string" ? title : void 0,
      className: cn("flex flex-col gap-0.5", className),
      ...props,
      children: [
        title && (collapsed ? /* @__PURE__ */ jsx31("div", { "aria-hidden": "true", className: "mx-2 my-2 h-px bg-sidebar-border" }) : collapsible ? /* @__PURE__ */ jsxs21(
          "button",
          {
            type: "button",
            "data-slot": "button",
            "aria-expanded": open,
            "aria-controls": id,
            onClick: () => setOpen(!open),
            className: "mt-3 mb-1 flex w-full cursor-pointer items-center justify-between rounded-sm border-0 bg-transparent px-2 py-1 text-caption font-medium tracking-wider text-sidebar-foreground/50 uppercase outline-none hover:text-sidebar-foreground/80 focus-visible:ring-2 focus-visible:ring-sidebar-ring",
            children: [
              title,
              /* @__PURE__ */ jsx31(
                ChevronDown,
                {
                  "aria-hidden": "true",
                  className: cn(
                    "size-3.5 transition-transform duration-200",
                    !open && "-rotate-90"
                  )
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsx31("div", { className: "mt-3 mb-1 px-2 py-1 text-caption font-medium tracking-wider text-sidebar-foreground/50 uppercase", children: title })),
        /* @__PURE__ */ jsx31("div", { id, hidden: !showItems, className: "flex flex-col gap-0.5", children })
      ]
    }
  );
}
var itemClass = (active) => cn(
  "relative flex h-9 w-full cursor-pointer items-center gap-3 rounded-field border-0 bg-transparent px-2.5 text-body-sm font-medium no-underline outline-none",
  "transition-colors duration-150 ease-standard",
  "focus-visible:ring-2 focus-visible:ring-sidebar-ring",
  "[&>svg]:size-[18px] [&>svg]:shrink-0",
  active ? "bg-sidebar-accent text-sidebar-accent-foreground before:absolute before:inset-y-2 before:left-0 before:w-0.5 before:rounded-full before:bg-sidebar-primary" : "text-sidebar-foreground/75 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
);
var SidebarItem = React19.forwardRef(
  function SidebarItem2({ href, icon, label, active, badge, tag, external, tourId, className, onClick, ...props }, ref) {
    const { collapsed } = useSidebar();
    const Link = useRascalLink();
    const hasBadge = badge !== void 0 && badge > 0;
    const content = /* @__PURE__ */ jsxs21(Fragment3, { children: [
      icon,
      /* @__PURE__ */ jsx31("span", { className: cn("min-w-0 flex-1 truncate text-left", collapsed && "sr-only"), children: label }),
      !collapsed && tag && /* @__PURE__ */ jsx31("span", { className: "rounded-sm border border-sidebar-border px-1 py-0.5 text-caption leading-none font-semibold tracking-wide text-sidebar-foreground/70 uppercase", children: tag }),
      hasBadge && (collapsed ? /* @__PURE__ */ jsx31(
        "span",
        {
          "aria-hidden": "true",
          className: "absolute top-1.5 right-1.5 size-2 rounded-full bg-sidebar-primary"
        }
      ) : /* @__PURE__ */ jsx31("span", { className: "numeric rounded-full bg-sidebar-primary px-1.5 py-0.5 text-caption leading-none font-semibold text-sidebar-primary-foreground", children: badge > 99 ? "99+" : badge })),
      hasBadge && collapsed && /* @__PURE__ */ jsx31("span", { className: "sr-only", children: `(${badge})` })
    ] });
    const shared = {
      "data-slot": "sidebar-item",
      "data-tour-id": tourId,
      "aria-current": active ? "page" : void 0,
      className: cn(itemClass(active), className)
    };
    const element = !href ? /* @__PURE__ */ jsx31(
      "button",
      {
        ref,
        type: "button",
        "data-tour-id": tourId,
        "aria-current": shared["aria-current"],
        onClick,
        ...props,
        "data-slot": "button",
        className: shared.className,
        children: content
      }
    ) : external ? /* @__PURE__ */ jsx31(
      "a",
      {
        ref,
        href,
        target: "_blank",
        rel: "noopener noreferrer",
        onClick,
        ...shared,
        ...props,
        children: content
      }
    ) : /* @__PURE__ */ jsx31(
      Link,
      {
        ref,
        href,
        onClick,
        ...shared,
        ...props,
        children: content
      }
    );
    if (!collapsed) return element;
    return /* @__PURE__ */ jsxs21(Tooltip, { children: [
      /* @__PURE__ */ jsx31(TooltipTrigger, { asChild: true, children: element }),
      /* @__PURE__ */ jsx31(TooltipContent, { side: "right", children: label })
    ] });
  }
);
function SidebarCollapseButton({
  expandLabel = "Laajenna sivupalkki",
  collapseLabel = "Pienenn\xE4 sivupalkki",
  className
}) {
  const { collapsed, toggle, expand } = useSidebar();
  if (expand === "hover") return null;
  const label = collapsed ? expandLabel : collapseLabel;
  return /* @__PURE__ */ jsx31(
    "button",
    {
      type: "button",
      "data-slot": "button",
      "aria-label": label,
      "aria-expanded": !collapsed,
      onClick: toggle,
      className: cn(
        "inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-field border-0 bg-transparent text-sidebar-foreground/60 outline-none transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring",
        className
      ),
      children: collapsed ? /* @__PURE__ */ jsx31(PanelLeftOpen, { "aria-hidden": "true", className: "size-4" }) : /* @__PURE__ */ jsx31(PanelLeftClose, { "aria-hidden": "true", className: "size-4" })
    }
  );
}
function SidebarBrand({
  name,
  logoUrl,
  subtitle,
  className
}) {
  const { collapsed } = useSidebar();
  return /* @__PURE__ */ jsxs21(
    "div",
    {
      "data-slot": "sidebar-brand",
      className: cn("flex min-w-0 items-center gap-2.5", className),
      children: [
        /* @__PURE__ */ jsx31("span", { className: "flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-field bg-sidebar-accent text-body-sm font-semibold text-sidebar-accent-foreground", children: logoUrl ? /* @__PURE__ */ jsx31("img", { src: logoUrl, alt: "", className: "size-full object-contain" }) : name.trim().charAt(0).toUpperCase() }),
        !collapsed && /* @__PURE__ */ jsxs21("span", { className: "flex min-w-0 flex-col", children: [
          /* @__PURE__ */ jsx31("span", { className: "truncate text-body-sm font-semibold text-sidebar-accent-foreground", children: name }),
          subtitle && /* @__PURE__ */ jsx31("span", { className: "truncate text-caption text-sidebar-foreground/60", children: subtitle })
        ] })
      ]
    }
  );
}

// src/ui/trend-label.tsx
import { jsx as jsx32, jsxs as jsxs22 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsxs22(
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
        /* @__PURE__ */ jsx32("span", { "aria-hidden": "true", className: "text-[0.7em] leading-none", children: ARROW[direction] }),
        children
      ]
    }
  );
}

// src/ui/stat-tile.tsx
import { jsx as jsx33, jsxs as jsxs23 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsxs23(
    "div",
    {
      "data-slot": "stat-tile",
      className: cn(
        "flex min-w-0 flex-col gap-1 rounded-card border border-border bg-card px-4 py-3",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ jsx33("span", { className: "text-body-sm text-muted-foreground", children: label }),
        /* @__PURE__ */ jsx33(BigNumber, { value, of, unit }),
        target && /* @__PURE__ */ jsx33("span", { className: "text-caption text-muted-foreground", children: target }),
        trend && /* @__PURE__ */ jsx33(TrendLabel, { direction: trend.direction, tone, children: trend.text })
      ]
    }
  );
}

// src/ui/status-line.tsx
import * as React20 from "react";
import { jsx as jsx34, jsxs as jsxs24 } from "react/jsx-runtime";
function StatusLine({
  title,
  hint,
  items,
  max = 3,
  className,
  ...props
}) {
  const headingId = React20.useId();
  if (!items.length) return null;
  return /* @__PURE__ */ jsxs24(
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
        /* @__PURE__ */ jsx34(
          "h3",
          {
            id: headingId,
            className: "m-0 text-body-sm font-semibold tracking-normal text-foreground",
            children: title
          }
        ),
        hint && /* @__PURE__ */ jsx34("p", { className: "m-0 mb-2 text-caption text-muted-foreground", children: hint }),
        /* @__PURE__ */ jsx34("ul", { className: "m-0 flex list-none flex-col gap-1.5 p-0", children: items.slice(0, max).map((item) => /* @__PURE__ */ jsxs24("li", { className: "flex items-start gap-2.5", children: [
          item.icon && /* @__PURE__ */ jsx34(
            "span",
            {
              "aria-hidden": "true",
              className: "mt-0.5 flex shrink-0 text-primary-strong [&>svg]:size-4",
              children: item.icon
            }
          ),
          /* @__PURE__ */ jsx34("span", { className: "min-w-0 flex-1 text-body-sm text-foreground", children: item.text }),
          item.action && /* @__PURE__ */ jsx34("span", { className: "shrink-0", children: item.action })
        ] }, item.key)) })
      ]
    }
  );
}

// src/ui/switch.tsx
import * as React21 from "react";
import { Switch as SwitchPrimitive } from "radix-ui";
import { jsx as jsx35 } from "react/jsx-runtime";
var Switch = React21.forwardRef(function Switch2({
  className,
  size = "default",
  ...props
}, ref) {
  return /* @__PURE__ */ jsx35(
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
      children: /* @__PURE__ */ jsx35(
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

// src/ui/tabs.tsx
import * as React22 from "react";
import { Tabs as TabsPrimitive } from "radix-ui";
import { jsx as jsx36, jsxs as jsxs25 } from "react/jsx-runtime";
var listClass = "inline-flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full border border-border bg-muted p-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";
var triggerClass = cn(
  "inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border-0 bg-transparent px-3 text-body-sm font-medium text-muted-foreground",
  "transition-[color,background-color,box-shadow] duration-150 ease-standard hover:text-foreground",
  "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
  "disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0"
);
var activeClass = "bg-card text-foreground shadow-xs";
function TabCount({ count, tone = "muted" }) {
  return /* @__PURE__ */ jsx36(
    "span",
    {
      "data-slot": "tab-count",
      "data-tone": tone,
      className: cn(
        "numeric rounded-full px-1.5 text-caption",
        tone === "primary" ? "bg-primary font-semibold text-primary-foreground" : "bg-background text-muted-foreground"
      ),
      children: count
    }
  );
}
function Tabs({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx36(
    TabsPrimitive.Root,
    {
      "data-slot": "tabs",
      className: cn("flex flex-col gap-4", className),
      ...props
    }
  );
}
var TabsList = React22.forwardRef(function TabsList2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx36(
    TabsPrimitive.List,
    {
      ref,
      "data-slot": "tabs-list",
      className: cn(listClass, className),
      ...props
    }
  );
});
var TabsTrigger = React22.forwardRef(function TabsTrigger2({ className, count, countTone, children, ...props }, ref) {
  return /* @__PURE__ */ jsxs25(
    TabsPrimitive.Trigger,
    {
      ref,
      "data-slot": "tabs-trigger",
      className: cn(
        triggerClass,
        "data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-xs",
        className
      ),
      ...props,
      children: [
        children,
        count !== void 0 && /* @__PURE__ */ jsx36(TabCount, { count, tone: countTone })
      ]
    }
  );
});
var TabsContent = React22.forwardRef(function TabsContent2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx36(
    TabsPrimitive.Content,
    {
      ref,
      "data-slot": "tabs-content",
      className: cn("outline-none", className),
      ...props
    }
  );
});
function NavTabs({ items, className, ...props }) {
  const Link = useRascalLink();
  return /* @__PURE__ */ jsx36("nav", { "data-slot": "nav-tabs", className: cn(listClass, className), ...props, children: items.map((item) => /* @__PURE__ */ jsxs25(
    Link,
    {
      href: item.href,
      "aria-current": item.active ? "page" : void 0,
      className: cn(
        triggerClass,
        "no-underline",
        item.active && activeClass
      ),
      children: [
        item.icon,
        item.label,
        item.count !== void 0 && /* @__PURE__ */ jsx36(TabCount, { count: item.count, tone: item.countTone })
      ]
    },
    item.href
  )) });
}

// src/ui/textarea.tsx
import * as React23 from "react";
import { jsx as jsx37 } from "react/jsx-runtime";
var Textarea = React23.forwardRef(function Textarea2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx37(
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
export {
  ACCOUNT_MANAGE_URL,
  AccountAvatar,
  AccountMenu,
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
  DEFAULT_ACCOUNT_MENU_LABELS,
  DEFAULT_NOTIFICATION_LABELS,
  DEFAULT_PAGINATION_LABELS,
  DataTable,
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
  NavTabs,
  Notice,
  NotificationBell,
  PAGE_WIDTH_CLASS,
  PaceChart,
  PageContainer,
  PageHeader,
  Pagination,
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
  RascalLinkProvider,
  SIDEBAR_WIDTH_COLLAPSED,
  SIDEBAR_WIDTH_EXPANDED,
  SearchInput,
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
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetOverlay,
  SheetTitle,
  SheetTrigger,
  Sidebar,
  SidebarBrand,
  SidebarCollapseButton,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarItem,
  SidebarProvider,
  SidebarSection,
  Skeleton,
  StatTile,
  StatusLine,
  Switch,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  TrendLabel,
  badgeVariants,
  barRatio,
  bestActiveHref,
  buttonVariants,
  chipVariants,
  cn,
  contrastRatio,
  cumulative,
  formatNotificationDate,
  formatRelativeTime,
  hexToLinearSrgb,
  isActivePath,
  isInteractiveTarget,
  linePath,
  noticeActionClass,
  noticeDestructiveActionClass,
  noticePrimaryActionClass,
  noticeVariants,
  oklchToLinearSrgb,
  pageWindow,
  parseOklch,
  relativeLuminance,
  seriesMax,
  tileClass,
  toneColor,
  useRascalLink,
  useSidebar
};

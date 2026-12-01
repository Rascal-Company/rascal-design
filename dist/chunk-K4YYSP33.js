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

// src/ui/button.tsx
import * as React from "react";
import { cva } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { Slot } from "radix-ui";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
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
var Button = React.forwardRef(function Button2({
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
  return /* @__PURE__ */ jsx(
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
      children: asChild ? children : loading && iconOnly ? /* @__PURE__ */ jsx(Loader2, { className: "animate-spin", "aria-hidden": "true" }) : /* @__PURE__ */ jsxs(Fragment, { children: [
        loading && /* @__PURE__ */ jsx(Loader2, { className: "animate-spin", "aria-hidden": "true" }),
        children
      ] })
    }
  );
});

// src/ui/dialog.tsx
import * as React2 from "react";
import { XIcon } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function Dialog({
  ...props
}) {
  return /* @__PURE__ */ jsx2(DialogPrimitive.Root, { "data-slot": "dialog", ...props });
}
var DialogTrigger = React2.forwardRef(function DialogTrigger2({
  ...props
}, ref) {
  return /* @__PURE__ */ jsx2(DialogPrimitive.Trigger, { ref, "data-slot": "dialog-trigger", ...props });
});
function DialogPortal({
  ...props
}) {
  return /* @__PURE__ */ jsx2(DialogPrimitive.Portal, { "data-slot": "dialog-portal", ...props });
}
var DialogClose = React2.forwardRef(function DialogClose2({
  ...props
}, ref) {
  return /* @__PURE__ */ jsx2(DialogPrimitive.Close, { ref, "data-slot": "dialog-close", ...props });
});
var DialogOverlay = React2.forwardRef(function DialogOverlay2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx2(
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
  return /* @__PURE__ */ jsx2(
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
var DialogContent = React2.forwardRef(function DialogContent2({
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
  return /* @__PURE__ */ jsxs2(DialogPortal, { "data-slot": "dialog-portal", children: [
    modal ? /* @__PURE__ */ jsx2(DialogOverlay, { className: overlayClassName }) : /* @__PURE__ */ jsx2(StandInOverlay, { className: overlayClassName }),
    /* @__PURE__ */ jsxs2(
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
          showCloseButton && /* @__PURE__ */ jsxs2(
            DialogPrimitive.Close,
            {
              "data-slot": "dialog-close",
              className: "absolute top-4 right-4 cursor-pointer rounded-field border border-transparent px-3.5 py-[0.5em] text-sm font-medium opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
              children: [
                /* @__PURE__ */ jsx2(XIcon, {}),
                /* @__PURE__ */ jsx2("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
});
var DialogHeader = React2.forwardRef(function DialogHeader2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx2(
    "div",
    {
      ref,
      "data-slot": "dialog-header",
      className: cn("flex flex-col gap-2 text-center sm:text-left", className),
      ...props
    }
  );
});
var DialogFooter = React2.forwardRef(function DialogFooter2({
  className,
  showCloseButton = false,
  children,
  ...props
}, ref) {
  return /* @__PURE__ */ jsxs2(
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
        showCloseButton && /* @__PURE__ */ jsx2(DialogPrimitive.Close, { asChild: true, children: /* @__PURE__ */ jsx2(Button, { variant: "outline", children: "Close" }) })
      ]
    }
  );
});
var DialogTitle = React2.forwardRef(function DialogTitle2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx2(
    DialogPrimitive.Title,
    {
      ref,
      "data-slot": "dialog-title",
      className: cn("text-title-sm leading-tight font-semibold", className),
      ...props
    }
  );
});
var DialogDescription = React2.forwardRef(function DialogDescription2({
  className,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx2(
    DialogPrimitive.Description,
    {
      ref,
      "data-slot": "dialog-description",
      className: cn("text-body-sm text-muted-foreground", className),
      ...props
    }
  );
});

export {
  cn,
  buttonVariants,
  Button,
  Dialog,
  DialogTrigger,
  DialogPortal,
  DialogClose,
  DialogOverlay,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription
};

"use client";
"use client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from "./chunk-2XBEKHZ6.js";
import {
  cn
} from "./chunk-VY6E5QWB.js";

// src/ui/command.tsx
import * as React from "react";
import { Command as CommandPrimitive } from "cmdk";
import { SearchIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
var COMMAND_PALETTE_EVENT = "rascal:command-palette";
function openCommandPalette() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(COMMAND_PALETTE_EVENT));
  }
}
function useCommandPaletteShortcut(setOpen) {
  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    document.addEventListener("keydown", onKey);
    window.addEventListener(COMMAND_PALETTE_EVENT, onOpen);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener(COMMAND_PALETTE_EVENT, onOpen);
    };
  }, [setOpen]);
}
var Command = React.forwardRef(function Command2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx(
    CommandPrimitive,
    {
      ref,
      "data-slot": "command",
      className: cn(
        "flex h-full w-full flex-col overflow-hidden rounded-field bg-popover text-popover-foreground",
        className
      ),
      ...props
    }
  );
});
var CommandInput = React.forwardRef(function CommandInput2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsxs(
    "div",
    {
      "data-slot": "command-input-wrapper",
      className: "flex h-11 items-center gap-2 border-b border-border px-3",
      children: [
        /* @__PURE__ */ jsx(SearchIcon, { "aria-hidden": "true", className: "size-4 shrink-0 text-muted-foreground" }),
        /* @__PURE__ */ jsx(
          CommandPrimitive.Input,
          {
            ref,
            "data-slot": "command-input",
            className: cn(
              "flex h-10 w-full bg-transparent py-3 text-body-sm outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
              className
            ),
            ...props
          }
        )
      ]
    }
  );
});
var CommandList = React.forwardRef(function CommandList2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx(
    CommandPrimitive.List,
    {
      ref,
      "data-slot": "command-list",
      className: cn(
        "max-h-[min(24rem,60dvh)] scroll-py-1 overflow-x-hidden overflow-y-auto p-1",
        className
      ),
      ...props
    }
  );
});
function CommandEmpty(props) {
  return /* @__PURE__ */ jsx(
    CommandPrimitive.Empty,
    {
      "data-slot": "command-empty",
      className: "py-6 text-center text-body-sm text-muted-foreground",
      ...props
    }
  );
}
function CommandLoading({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    CommandPrimitive.Loading,
    {
      "data-slot": "command-loading",
      className: cn("py-6 text-center text-body-sm text-muted-foreground", className),
      ...props
    }
  );
}
function CommandGroup({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    CommandPrimitive.Group,
    {
      "data-slot": "command-group",
      className: cn(
        "overflow-hidden p-1 text-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-caption [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground",
        className
      ),
      ...props
    }
  );
}
function CommandSeparator({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    CommandPrimitive.Separator,
    {
      "data-slot": "command-separator",
      className: cn("-mx-1 h-px bg-border", className),
      ...props
    }
  );
}
var CommandItem = React.forwardRef(function CommandItem2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx(
    CommandPrimitive.Item,
    {
      ref,
      "data-slot": "command-item",
      className: cn(
        "relative flex cursor-default items-center gap-2 rounded-field px-2 py-1.5 text-body-sm outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-[selected=true]:bg-muted data-[selected=true]:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
        className
      ),
      ...props
    }
  );
});
function CommandShortcut({ className, ...props }) {
  return /* @__PURE__ */ jsx(
    "kbd",
    {
      "data-slot": "command-shortcut",
      className: cn(
        "numeric ml-auto font-sans text-caption tracking-widest text-muted-foreground",
        className
      ),
      ...props
    }
  );
}
function CommandDialog({
  title = "Haku",
  description = "Hae ja siirry.",
  children,
  className,
  shouldFilter,
  ...props
}) {
  return /* @__PURE__ */ jsxs(Dialog, { ...props, children: [
    /* @__PURE__ */ jsxs(DialogHeader, { className: "sr-only", children: [
      /* @__PURE__ */ jsx(DialogTitle, { children: title }),
      /* @__PURE__ */ jsx(DialogDescription, { children: description })
    ] }),
    /* @__PURE__ */ jsx(
      DialogContent,
      {
        className: cn("top-[20%] translate-y-0 overflow-hidden p-0 sm:max-w-xl", className),
        showCloseButton: false,
        children: /* @__PURE__ */ jsx(Command, { shouldFilter, children })
      }
    )
  ] });
}
function CommandPalette({
  open,
  onOpenChange,
  groups,
  placeholder = "Hae tai kirjoita komento\u2026",
  emptyText = "Ei tuloksia.",
  loading = false,
  loadingText = "Haetaan\u2026",
  query,
  onQueryChange,
  shouldFilter,
  closeOnSelect = true,
  title,
  description
}) {
  const visible = groups.filter((g) => g.items.length > 0);
  return /* @__PURE__ */ jsxs(
    CommandDialog,
    {
      open,
      onOpenChange,
      shouldFilter,
      title,
      description,
      children: [
        /* @__PURE__ */ jsx(
          CommandInput,
          {
            placeholder,
            value: query,
            onValueChange: onQueryChange
          }
        ),
        /* @__PURE__ */ jsxs(CommandList, { children: [
          loading && /* @__PURE__ */ jsx(CommandLoading, { children: loadingText }),
          !loading && /* @__PURE__ */ jsx(CommandEmpty, { children: emptyText }),
          visible.map((group, gi) => /* @__PURE__ */ jsxs(React.Fragment, { children: [
            gi > 0 && /* @__PURE__ */ jsx(CommandSeparator, {}),
            /* @__PURE__ */ jsx(CommandGroup, { heading: group.heading, children: group.items.map((item, ii) => /* @__PURE__ */ jsxs(
              CommandItem,
              {
                value: `${typeof item.label === "string" ? item.label : ""}\u200B${gi}.${ii}`,
                keywords: item.keywords ?? (typeof item.label === "string" ? [item.label] : void 0),
                disabled: item.disabled,
                onSelect: () => {
                  item.onSelect();
                  if (closeOnSelect) onOpenChange(false);
                },
                children: [
                  item.icon,
                  /* @__PURE__ */ jsx("span", { className: "min-w-0 flex-1 truncate", children: item.label }),
                  item.hint && /* @__PURE__ */ jsx("span", { className: "truncate text-caption text-muted-foreground", children: item.hint }),
                  item.shortcut && /* @__PURE__ */ jsx(CommandShortcut, { children: item.shortcut })
                ]
              },
              item.id
            )) })
          ] }, group.id))
        ] })
      ]
    }
  );
}
export {
  COMMAND_PALETTE_EVENT,
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandLoading,
  CommandPalette,
  CommandSeparator,
  CommandShortcut,
  openCommandPalette,
  useCommandPaletteShortcut
};

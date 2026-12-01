"use client";

import * as React from "react";
import { Command as CommandPrimitive } from "cmdk";
import { SearchIcon } from "lucide-react";

import { cn } from "../lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./dialog";

/**
 * Command ja CommandPalette (RAS-1641). Vienti: `@rascal/theme/ui/command`
 * (cmdk).
 *
 * - `Command*`-osat: haettava lista valitsimiin ja yhdistelmäkenttiin
 *   (tunnisteet, yrityshaku).
 * - `CommandPalette`: koko sovelluksen ⌘K-haku. Sovellus antaa ryhmät ja
 *   hoitaa haun (palvelinhaku: `query` + `onQueryChange`, `shouldFilter={false}`).
 * - `openCommandPalette()` avaa paletin mistä tahansa (SearchPill,
 *   sivupalkin hakunappi) ilman keinotekoista näppäintapahtumaa.
 */
export const COMMAND_PALETTE_EVENT = "rascal:command-palette";

export function openCommandPalette() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(COMMAND_PALETTE_EVENT));
  }
}

/** ⌘K / Ctrl+K ja openCommandPalette() vaihtavat paletin auki ja kiinni. */
export function useCommandPaletteShortcut(
  setOpen: React.Dispatch<React.SetStateAction<boolean>>,
) {
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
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

const Command = React.forwardRef<
  React.ComponentRef<typeof CommandPrimitive>,
  React.ComponentProps<typeof CommandPrimitive>
>(function Command({ className, ...props }, ref) {
  return (
    <CommandPrimitive
      ref={ref}
      data-slot="command"
      className={cn(
        "flex h-full w-full flex-col overflow-hidden rounded-field bg-popover text-popover-foreground",
        className,
      )}
      {...props}
    />
  );
});

const CommandInput = React.forwardRef<
  React.ComponentRef<typeof CommandPrimitive.Input>,
  React.ComponentProps<typeof CommandPrimitive.Input>
>(function CommandInput({ className, ...props }, ref) {
  return (
    <div
      data-slot="command-input-wrapper"
      className="flex h-11 items-center gap-2 border-b border-border px-3"
    >
      <SearchIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
      <CommandPrimitive.Input
        ref={ref}
        data-slot="command-input"
        className={cn(
          "flex h-10 w-full bg-transparent py-3 text-body-sm outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      />
    </div>
  );
});

const CommandList = React.forwardRef<
  React.ComponentRef<typeof CommandPrimitive.List>,
  React.ComponentProps<typeof CommandPrimitive.List>
>(function CommandList({ className, ...props }, ref) {
  return (
    <CommandPrimitive.List
      ref={ref}
      data-slot="command-list"
      className={cn(
        "max-h-[min(24rem,60dvh)] scroll-py-1 overflow-x-hidden overflow-y-auto p-1",
        className,
      )}
      {...props}
    />
  );
});

function CommandEmpty(props: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className="py-6 text-center text-body-sm text-muted-foreground"
      {...props}
    />
  );
}

function CommandLoading({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Loading>) {
  return (
    <CommandPrimitive.Loading
      data-slot="command-loading"
      className={cn("py-6 text-center text-body-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

function CommandGroup({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        "overflow-hidden p-1 text-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-caption [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

function CommandSeparator({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      data-slot="command-separator"
      className={cn("-mx-1 h-px bg-border", className)}
      {...props}
    />
  );
}

const CommandItem = React.forwardRef<
  React.ComponentRef<typeof CommandPrimitive.Item>,
  React.ComponentProps<typeof CommandPrimitive.Item>
>(function CommandItem({ className, ...props }, ref) {
  return (
    <CommandPrimitive.Item
      ref={ref}
      data-slot="command-item"
      className={cn(
        "relative flex cursor-default items-center gap-2 rounded-field px-2 py-1.5 text-body-sm outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-[selected=true]:bg-muted data-[selected=true]:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
});

function CommandShortcut({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="command-shortcut"
      className={cn(
        "numeric ml-auto font-sans text-caption tracking-widest text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

export interface CommandDialogProps extends React.ComponentProps<typeof Dialog> {
  title?: string;
  description?: string;
  className?: string;
  shouldFilter?: boolean;
  children?: React.ReactNode;
}

function CommandDialog({
  title = "Haku",
  description = "Hae ja siirry.",
  children,
  className,
  shouldFilter,
  ...props
}: CommandDialogProps) {
  return (
    <Dialog {...props}>
      <DialogHeader className="sr-only">
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>
      <DialogContent
        className={cn("top-[20%] translate-y-0 overflow-hidden p-0 sm:max-w-xl", className)}
        showCloseButton={false}
      >
        <Command shouldFilter={shouldFilter}>{children}</Command>
      </DialogContent>
    </Dialog>
  );
}

export interface CommandPaletteItem {
  id: string;
  label: React.ReactNode;
  /** Hakusanat paikalliseen suodatukseen; oletus label, jos se on teksti. */
  keywords?: string[];
  icon?: React.ReactNode;
  hint?: React.ReactNode;
  shortcut?: string;
  disabled?: boolean;
  onSelect: () => void;
}

export interface CommandPaletteGroup {
  id: string;
  heading?: React.ReactNode;
  items: readonly CommandPaletteItem[];
}

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  groups: readonly CommandPaletteGroup[];
  placeholder?: string;
  emptyText?: React.ReactNode;
  loading?: boolean;
  loadingText?: React.ReactNode;
  /** Ohjattu hakuteksti palvelinhakua varten. */
  query?: string;
  onQueryChange?: (query: string) => void;
  /** false, kun sovellus suodattaa itse (palvelinhaku). */
  shouldFilter?: boolean;
  /** Sulkeeko valinta paletin; oletus kyllä. */
  closeOnSelect?: boolean;
  title?: string;
  description?: string;
}

export function CommandPalette({
  open,
  onOpenChange,
  groups,
  placeholder = "Hae tai kirjoita komento…",
  emptyText = "Ei tuloksia.",
  loading = false,
  loadingText = "Haetaan…",
  query,
  onQueryChange,
  shouldFilter,
  closeOnSelect = true,
  title,
  description,
}: CommandPaletteProps) {
  const visible = groups.filter((g) => g.items.length > 0);
  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      shouldFilter={shouldFilter}
      title={title}
      description={description}
    >
      <CommandInput
        placeholder={placeholder}
        value={query}
        onValueChange={onQueryChange}
      />
      <CommandList>
        {loading && <CommandLoading>{loadingText}</CommandLoading>}
        {!loading && <CommandEmpty>{emptyText}</CommandEmpty>}
        {visible.map((group, gi) => (
          <React.Fragment key={group.id}>
            {gi > 0 && <CommandSeparator />}
            <CommandGroup heading={group.heading}>
              {group.items.map((item, ii) => (
                <CommandItem
                  key={item.id}
                  // cmdk hakee value + keywords -kentistä. Arvon pitää olla
                  // yksilöllinen; perään vain numerot, jotta tunniste ei osu hakuun.
                  value={`${typeof item.label === "string" ? item.label : ""}\u200b${gi}.${ii}`}
                  keywords={
                    item.keywords ??
                    (typeof item.label === "string" ? [item.label] : undefined)
                  }
                  disabled={item.disabled}
                  onSelect={() => {
                    item.onSelect();
                    if (closeOnSelect) onOpenChange(false);
                  }}
                >
                  {item.icon}
                  <span className="min-w-0 flex-1 truncate">{item.label}</span>
                  {item.hint && (
                    <span className="truncate text-caption text-muted-foreground">
                      {item.hint}
                    </span>
                  )}
                  {item.shortcut && <CommandShortcut>{item.shortcut}</CommandShortcut>}
                </CommandItem>
              ))}
            </CommandGroup>
          </React.Fragment>
        ))}
      </CommandList>
    </CommandDialog>
  );
}

export {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandLoading,
  CommandSeparator,
  CommandShortcut,
};

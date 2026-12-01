import * as React from 'react';
import { Command as Command$1 } from 'cmdk';
import { D as Dialog } from './dialog-DpRR_Dfe.js';
import 'radix-ui';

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
declare const COMMAND_PALETTE_EVENT = "rascal:command-palette";
declare function openCommandPalette(): void;
/** ⌘K / Ctrl+K ja openCommandPalette() vaihtavat paletin auki ja kiinni. */
declare function useCommandPaletteShortcut(setOpen: React.Dispatch<React.SetStateAction<boolean>>): void;
declare const Command: React.ForwardRefExoticComponent<Omit<{
    children?: React.ReactNode;
} & Pick<Pick<React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "key" | keyof React.HTMLAttributes<HTMLDivElement>> & {
    ref?: React.Ref<HTMLDivElement>;
} & {
    asChild?: boolean;
}, "key" | "asChild" | keyof React.HTMLAttributes<HTMLDivElement>> & {
    label?: string;
    shouldFilter?: boolean;
    filter?: (value: string, search: string, keywords?: string[]) => number;
    defaultValue?: string;
    value?: string;
    onValueChange?: (value: string) => void;
    loop?: boolean;
    disablePointerSelection?: boolean;
    vimBindings?: boolean;
} & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare const CommandInput: React.ForwardRefExoticComponent<Omit<Omit<Pick<Pick<React.DetailedHTMLProps<React.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>, "key" | keyof React.InputHTMLAttributes<HTMLInputElement>> & {
    ref?: React.Ref<HTMLInputElement>;
} & {
    asChild?: boolean;
}, "key" | "asChild" | keyof React.InputHTMLAttributes<HTMLInputElement>>, "type" | "onChange" | "value"> & {
    value?: string;
    onValueChange?: (search: string) => void;
} & React.RefAttributes<HTMLInputElement>, "ref"> & React.RefAttributes<HTMLInputElement>>;
declare const CommandList: React.ForwardRefExoticComponent<Omit<{
    children?: React.ReactNode;
} & Pick<Pick<React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "key" | keyof React.HTMLAttributes<HTMLDivElement>> & {
    ref?: React.Ref<HTMLDivElement>;
} & {
    asChild?: boolean;
}, "key" | "asChild" | keyof React.HTMLAttributes<HTMLDivElement>> & {
    label?: string;
} & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare function CommandEmpty(props: React.ComponentProps<typeof Command$1.Empty>): React.JSX.Element;
declare function CommandLoading({ className, ...props }: React.ComponentProps<typeof Command$1.Loading>): React.JSX.Element;
declare function CommandGroup({ className, ...props }: React.ComponentProps<typeof Command$1.Group>): React.JSX.Element;
declare function CommandSeparator({ className, ...props }: React.ComponentProps<typeof Command$1.Separator>): React.JSX.Element;
declare const CommandItem: React.ForwardRefExoticComponent<Omit<{
    children?: React.ReactNode;
} & Omit<Pick<Pick<React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "key" | keyof React.HTMLAttributes<HTMLDivElement>> & {
    ref?: React.Ref<HTMLDivElement>;
} & {
    asChild?: boolean;
}, "key" | "asChild" | keyof React.HTMLAttributes<HTMLDivElement>>, "onSelect" | "disabled" | "value"> & {
    disabled?: boolean;
    onSelect?: (value: string) => void;
    value?: string;
    keywords?: string[];
    forceMount?: boolean;
} & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare function CommandShortcut({ className, ...props }: React.ComponentProps<"kbd">): React.JSX.Element;
interface CommandDialogProps extends React.ComponentProps<typeof Dialog> {
    title?: string;
    description?: string;
    className?: string;
    shouldFilter?: boolean;
    children?: React.ReactNode;
}
declare function CommandDialog({ title, description, children, className, shouldFilter, ...props }: CommandDialogProps): React.JSX.Element;
interface CommandPaletteItem {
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
interface CommandPaletteGroup {
    id: string;
    heading?: React.ReactNode;
    items: readonly CommandPaletteItem[];
}
interface CommandPaletteProps {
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
declare function CommandPalette({ open, onOpenChange, groups, placeholder, emptyText, loading, loadingText, query, onQueryChange, shouldFilter, closeOnSelect, title, description, }: CommandPaletteProps): React.JSX.Element;

export { COMMAND_PALETTE_EVENT, Command, CommandDialog, type CommandDialogProps, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandLoading, CommandPalette, type CommandPaletteGroup, type CommandPaletteItem, type CommandPaletteProps, CommandSeparator, CommandShortcut, openCommandPalette, useCommandPaletteShortcut };

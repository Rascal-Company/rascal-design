import { ClassValue } from 'clsx';
import * as React$1 from 'react';
import { AlertDialog as AlertDialog$1, Checkbox as Checkbox$1, Dialog as Dialog$1, DropdownMenu as DropdownMenu$1, Label as Label$1, Popover as Popover$1, Select as Select$1, Separator as Separator$1, Switch as Switch$1, Tooltip as Tooltip$1 } from 'radix-ui';
import * as class_variance_authority_types from 'class-variance-authority/types';
import { VariantProps } from 'class-variance-authority';

declare function cn(...inputs: ClassValue[]): string;

/**
 * Kaavioiden geometria (tyylikirjasto, RAS-1623). Puhtaat funktiot, jotka
 * muuttavat luvut SVG-poluiksi viewBoxissa 0..1 (x oikealle, y alas).
 * Kaaviopohjat (ui/chart.tsx) piirtävät polut `preserveAspectRatio="none"`
 * -tilassa, joten ne venyvät mihin tahansa leveyteen.
 */
/** Suurin arvo kaikista sarjoista, vähintään 1 (ei nollalla jakoa). */
declare function seriesMax(series: ReadonlyArray<readonly number[]>): number;
/**
 * Viivan polku. Pisteet jaetaan tasavälein koko leveydelle; yksi piste
 * piirretään vaakaviivana, tyhjä sarja tyhjänä polkuna.
 */
declare function linePath(values: readonly number[], max: number): string;
/** Kertymä: juokseva summa. */
declare function cumulative(values: readonly number[]): number[];
/** Palkin korkeus osuutena (0..1). */
declare function barRatio(value: number, max: number): number;

/**
 * WCAG-kontrastin laskenta OKLCH- ja hex-väreille (tyylikirjasto, RAS-1623).
 *
 * Tokenit on kirjoitettu OKLCH-muodossa (`oklch(0.52 0.135 44)`). Tällä
 * lasketaan, täyttääkö tekstirooli 4,5:1-vaatimuksen pintaansa vasten.
 * Puhdas funktio: ei DOMia, ei riippuvuuksia.
 */
type Oklch = {
    l: number;
    c: number;
    h: number;
    alpha: number;
};
declare function parseOklch(value: string): Oklch | null;
/** OKLCH -> lineaarinen sRGB (0..1, leikattu väliin). */
declare function oklchToLinearSrgb({ l, c, h, }: Oklch): [number, number, number];
/** WCAG 2.x suhteellinen luminanssi lineaarisesta sRGB:stä. */
declare function relativeLuminance(rgb: [number, number, number]): number;
/** #rgb tai #rrggbb -> lineaarinen sRGB, tai null. */
declare function hexToLinearSrgb(value: string): [number, number, number] | null;
/** Kontrastisuhde kahden värin (OKLCH tai hex) välillä (1..21). */
declare function contrastRatio(fg: string, bg: string): number;

/**
 * Linkkikomponentti paketin komponenteille (ListRow, SelectableTile).
 *
 * Paketti ei riipu reitittimestä. Oletuksena linkki on tavallinen <a>.
 * Sovellus antaa oman reititinlinkkinsä kerran juuressa:
 *
 *   // react-router (rascal-ai)
 *   const RouterLink = React.forwardRef<HTMLAnchorElement, RascalLinkProps>(
 *     ({ href, ...p }, ref) => <Link ref={ref} to={href} {...p} />,
 *   );
 *   <RascalLinkProvider component={RouterLink}>…</RascalLinkProvider>
 *
 *   // Next.js (rascal-crm, rascal-pages): next/link ottaa href-propin suoraan
 *   <RascalLinkProvider component={NextLink}>…</RascalLinkProvider>
 */
type RascalLinkProps = Omit<React$1.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
    ref?: React$1.Ref<HTMLAnchorElement>;
};
type RascalLinkComponent = React$1.ElementType<RascalLinkProps>;
declare function RascalLinkProvider({ component, children, }: {
    component: RascalLinkComponent;
    children: React$1.ReactNode;
}): React$1.JSX.Element;
declare function useRascalLink(): RascalLinkComponent;

/**
 * ActionCard (tyylikirjasto, RAS-1623): "Mitä minun pitää tehdä?". Yksi asia,
 * syy ja yksi toiminto. Sivun ylin kerros.
 *
 * - `tone="action"`: käyttäjältä odotetaan jotain ("Sinun vuorosi"). Valkoinen
 *   kortti, pehmeä #FFD7BA-reuna ja kohotettu varjo ilman rengasta, ikoni,
 *   otsikko, syy ja yksi ensisijainen painike.
 * - `tone="quiet"`: mitään ei odoteta. Yksi vahvistusrivi ja valinnainen
 *   linkki; ei kilpaile sivun muun sisällön kanssa.
 */
interface ActionCardProps extends Omit<React$1.ComponentProps<"section">, "title"> {
    tone?: "action" | "quiet";
    icon?: React$1.ReactNode;
    /** action: otsikko. quiet: koko vahvistuslause. */
    title: React$1.ReactNode;
    /** Pieni label otsikon yllä, esim. "Sinun vuorosi". Vain action-sävyssä. */
    label?: React$1.ReactNode;
    /** Syy: miksi juuri tämä ja mitä seuraa. Vain action-sävyssä. */
    description?: React$1.ReactNode;
    /** Yksi toiminto. action: Button; quiet: linkki tai pieni painike. */
    action?: React$1.ReactNode;
}
declare function ActionCard({ tone, icon, title, label, description, action, className, ...props }: ActionCardProps): React$1.JSX.Element;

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
type ButtonVariant = "primary" | "secondary" | "ghost" | "destructive" | "link";
/** @deprecated Käytä kanonisia variantteja (ButtonVariant). */
type LegacyButtonVariant = "default" | "outline" | "success" | "danger" | "error" | "accent" | "empty";
type IconSize = "icon" | "icon-xs" | "icon-sm" | "icon-lg";
type TextSize = "sm" | "md" | "xs" | "lg";
/** @deprecated */
type LegacySize = "default" | "small" | "xl";
type ButtonSize = TextSize | IconSize | LegacySize;
declare const buttonVariants: (props?: ({
    variant?: "link" | "primary" | "secondary" | "ghost" | "destructive" | "success" | null | undefined;
    size?: "icon" | "icon-xs" | "icon-sm" | "icon-lg" | "sm" | "md" | "xs" | "lg" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
type BaseProps = Omit<React$1.ComponentProps<"button">, "aria-label"> & {
    variant?: ButtonVariant | LegacyButtonVariant;
    asChild?: boolean;
    /** Näyttää latausikonin ja estää painalluksen. */
    loading?: boolean;
    /** Täysi leveys puhelimella, automaattinen leveys sm:stä ylöspäin. */
    fullWidthMobile?: boolean;
};
/** Pelkän ikonin painikkeella on aina nimi ruudunlukijalle. */
type IconOnlyProps = {
    size: IconSize;
    "aria-label": string;
    "aria-labelledby"?: string;
} | {
    size: IconSize;
    "aria-label"?: string;
    "aria-labelledby": string;
};
type TextProps = {
    size?: TextSize | LegacySize;
    "aria-label"?: string;
};
type ButtonProps = BaseProps & (IconOnlyProps | TextProps);
/** Painike tekstillä: ei unionia, joten käy kääreiden pohjaksi (Omit, Pick). */
type TextButtonProps = BaseProps & TextProps;
type ButtonTextSize = TextSize | LegacySize;
declare const Button: React$1.ForwardRefExoticComponent<(Omit<Omit<React$1.DetailedHTMLProps<React$1.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>, "aria-label"> & {
    variant?: ButtonVariant | LegacyButtonVariant;
    asChild?: boolean;
    /** Näyttää latausikonin ja estää painalluksen. */
    loading?: boolean;
    /** Täysi leveys puhelimella, automaattinen leveys sm:stä ylöspäin. */
    fullWidthMobile?: boolean;
} & {
    size: IconSize;
    "aria-label": string;
    "aria-labelledby"?: string;
}, "ref"> | Omit<Omit<React$1.DetailedHTMLProps<React$1.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>, "aria-label"> & {
    variant?: ButtonVariant | LegacyButtonVariant;
    asChild?: boolean;
    /** Näyttää latausikonin ja estää painalluksen. */
    loading?: boolean;
    /** Täysi leveys puhelimella, automaattinen leveys sm:stä ylöspäin. */
    fullWidthMobile?: boolean;
} & {
    size: IconSize;
    "aria-label"?: string;
    "aria-labelledby": string;
}, "ref"> | Omit<Omit<React$1.DetailedHTMLProps<React$1.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>, "aria-label"> & {
    variant?: ButtonVariant | LegacyButtonVariant;
    asChild?: boolean;
    /** Näyttää latausikonin ja estää painalluksen. */
    loading?: boolean;
    /** Täysi leveys puhelimella, automaattinen leveys sm:stä ylöspäin. */
    fullWidthMobile?: boolean;
} & TextProps, "ref">) & React$1.RefAttributes<HTMLButtonElement>>;

declare function AlertDialog({ ...props }: React$1.ComponentProps<typeof AlertDialog$1.Root>): React$1.JSX.Element;
declare const AlertDialogTrigger: React$1.ForwardRefExoticComponent<Omit<AlertDialog$1.AlertDialogTriggerProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
declare function AlertDialogPortal({ ...props }: React$1.ComponentProps<typeof AlertDialog$1.Portal>): React$1.JSX.Element;
declare const AlertDialogOverlay: React$1.ForwardRefExoticComponent<Omit<AlertDialog$1.AlertDialogOverlayProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const AlertDialogContent: React$1.ForwardRefExoticComponent<Omit<AlertDialog$1.AlertDialogContentProps & React$1.RefAttributes<HTMLDivElement> & {
    size?: "default" | "sm";
}, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const AlertDialogHeader: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const AlertDialogFooter: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const AlertDialogTitle: React$1.ForwardRefExoticComponent<Omit<AlertDialog$1.AlertDialogTitleProps & React$1.RefAttributes<HTMLHeadingElement>, "ref"> & React$1.RefAttributes<HTMLHeadingElement>>;
declare const AlertDialogDescription: React$1.ForwardRefExoticComponent<Omit<AlertDialog$1.AlertDialogDescriptionProps & React$1.RefAttributes<HTMLParagraphElement>, "ref"> & React$1.RefAttributes<HTMLParagraphElement>>;
declare const AlertDialogMedia: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const AlertDialogAction: React$1.ForwardRefExoticComponent<Omit<AlertDialog$1.AlertDialogActionProps & React$1.RefAttributes<HTMLButtonElement> & Pick<TextButtonProps, "size" | "variant">, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
declare const AlertDialogCancel: React$1.ForwardRefExoticComponent<Omit<AlertDialog$1.AlertDialogCancelProps & React$1.RefAttributes<HTMLButtonElement> & Pick<TextButtonProps, "size" | "variant">, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;

declare const badgeVariants: (props?: ({
    variant?: "link" | "secondary" | "ghost" | "destructive" | "default" | "outline" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
type BadgeProps = React$1.ComponentProps<"span"> & VariantProps<typeof badgeVariants> & {
    asChild?: boolean;
};
declare function Badge({ className, variant, asChild, ...props }: BadgeProps): React$1.JSX.Element;

/**
 * BigNumber (Suunta D): iso luku Geist Monolla, tasaleveät numerot, ja
 * perässä "/ tavoite" himmeänä. Yksikkö pienellä luvun jälkeen.
 *
 *   <BigNumber value="6" of="12" unit="julkaisua" />
 */
interface BigNumberProps extends React$1.ComponentProps<"span"> {
    value: React$1.ReactNode;
    /** Tavoite tai kokonaismäärä; näkyy muodossa "/ 12". */
    of?: React$1.ReactNode;
    unit?: React$1.ReactNode;
    /** md = laatat (28 px), lg = sivun päänumero (40 px), sm = rivit (20 px). */
    size?: "sm" | "md" | "lg";
}
declare function BigNumber({ value, of, unit, size, className, ...props }: BigNumberProps): React$1.JSX.Element;

/**
 * Card (tyylikirjasto, RAS-1623): tasainen pinta reunaviivalla. Otsikko,
 * yhden rivin selitys, sisältö ja toiminto oikeassa yläkulmassa.
 *
 * Syvyys on tasainen (`shadow-flat`): kortit erottuvat reunalla, eivät
 * varjolla. Varjo kuuluu vain popovereille ja modaaleille.
 */
interface CardProps extends Omit<React$1.ComponentProps<"section">, "title"> {
    title?: React$1.ReactNode;
    /** Yksi rivi: mitä tässä näkyy. Pidempi perustelu "Miksi?"-kohdan taakse. */
    description?: React$1.ReactNode;
    /** Toiminto otsikon oikealla puolella (yleensä Button size="sm"). */
    action?: React$1.ReactNode;
    /** Otsikkotaso; oletuksena h2. */
    headingLevel?: 2 | 3 | 4;
    /** tiivis = pienempi sisennys listoille ja sivupaneeleille. */
    density?: "default" | "compact";
}
declare function Card({ title, description, action, headingLevel, density, className, children, ...props }: CardProps): React$1.JSX.Element;

/**
 * Kaaviopohjat (tyylikirjasto, RAS-1623): viiva, palkki ja kertymä
 * tahtiviivaa vasten.
 *
 * Säännöt:
 *  - Tieto ei ole koskaan pelkän värin varassa: sarjat erotetaan myös
 *    viivatyylillä (yhtenäinen / katkoviiva) ja selitteellä, palkeilla on
 *    arvo tekstinä, ja jokaisella kaaviolla on sanallinen `label`
 *    ruudunlukijalle.
 *  - Värit tulevat rooleista: `chart-1…6` sarjoille, tilaväri (success,
 *    destructive) vain silloin, kun väri kertoo tilan.
 *  - Viivat piirretään viewBoxiin 0..1 ja venyvät leveyteen; pisteet ovat
 *    HTML:ää, jotta ne pysyvät pyöreinä.
 */
type ChartTone = "primary" | "chart-1" | "chart-2" | "chart-3" | "chart-4" | "chart-5" | "chart-6" | "success" | "warning" | "destructive" | "muted";
declare function toneColor(tone: ChartTone): string;
interface ChartSeries {
    id: string;
    label: string;
    values: readonly number[];
    tone?: ChartTone;
    /** Katkoviiva: vertailu, tavoite tai ennuste. */
    dashed?: boolean;
}
interface LineChartProps extends React$1.ComponentProps<"figure"> {
    series: readonly ChartSeries[];
    /** Sanallinen yhteenveto ruudunlukijalle, esim. "Näyttökerrat nousivat 1 200:sta 1 900:aan". */
    label: string;
    height?: number;
    /** x-akselin päätypisteiden nimet, esim. ["1.11.", "30.11."]. */
    xLabels?: readonly [string, string];
    legend?: boolean;
}
declare function LineChart({ series, label, height, xLabels, legend, className, ...props }: LineChartProps): React$1.JSX.Element;
interface BarDatum {
    key: string;
    /** Palkin nimi akselilla, esim. "LinkedIn" tai "vk 47". */
    label: string;
    value: number;
    /** Näytettävä arvo; oletuksena luku sellaisenaan. */
    valueLabel?: string;
    tone?: ChartTone;
}
interface BarChartProps extends React$1.ComponentProps<"figure"> {
    bars: readonly BarDatum[];
    label: string;
    height?: number;
    tone?: ChartTone;
}
declare function BarChart({ bars, label, height, tone, className, ...props }: BarChartProps): React$1.JSX.Element;
interface PaceMarker {
    key: string;
    /** Sijainti viewBoxissa 0..1. */
    x: number;
    y: number;
    label: string;
}
interface PaceChartProps extends React$1.ComponentProps<"figure"> {
    /** Sanallinen yhteenveto ruudunlukijalle; ilman sitä kortin otsikko kertoo. */
    label?: string;
    /** Toteuman kertymä polkuna viewBoxissa 0..1. */
    actualPath: string;
    /** Tahtiviiva (suora nollasta tavoitteeseen) polkuna. */
    pacePath: string;
    /** Pisteet, esim. julkaisupäivät; jokaisella on nimi. */
    markers?: readonly PaceMarker[];
    /** Toteuman viiva. Oletus primary (oranssi, Suunta D); success tai
     *  destructive, kun viivan väri kertoo tilan. */
    tone?: ChartTone;
    height?: number;
    /** Selitteen tekstit; ilman niitä selitettä ei piirretä. */
    legend?: {
        actual: string;
        pace: string;
    };
}
/** Kertymä tahtiviivaa vasten (tavoitekäyrä). */
declare function PaceChart({ actualPath, pacePath, markers, tone, height, legend, label, className, ...props }: PaceChartProps): React$1.JSX.Element;

declare const Checkbox: React$1.ForwardRefExoticComponent<Omit<Checkbox$1.CheckboxProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;

/**
 * Chip (tyylikirjasto, RAS-1623): tila, teema, sarja tai tapahtuma yhdellä
 * sanalla tai kahdella. Sävy kertoo merkityksen, mutta teksti kertoo sen
 * aina myös, joten tieto ei ole värin varassa.
 *
 * Badge (ui/badge.tsx) on täytetty laskuri- ja korostusmerkki; Chip on
 * rauhallinen, vaalea merkki listoihin ja kortteihin.
 */
type ChipTone = "neutral" | "primary" | "success" | "warning" | "destructive" | "info";
declare const chipVariants: (props?: ({
    tone?: "primary" | "destructive" | "success" | "warning" | "neutral" | "info" | null | undefined;
    size?: "sm" | "md" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface ChipProps extends React$1.ComponentProps<"span"> {
    tone?: ChipTone;
    size?: "sm" | "md";
    icon?: React$1.ReactNode;
}
declare function Chip({ tone, size, icon, className, children, ...props }: ChipProps): React$1.JSX.Element;

declare function Dialog({ ...props }: React$1.ComponentProps<typeof Dialog$1.Root>): React$1.JSX.Element;
declare const DialogTrigger: React$1.ForwardRefExoticComponent<Omit<Dialog$1.DialogTriggerProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
declare function DialogPortal({ ...props }: React$1.ComponentProps<typeof Dialog$1.Portal>): React$1.JSX.Element;
declare const DialogClose: React$1.ForwardRefExoticComponent<Omit<Dialog$1.DialogCloseProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
declare const DialogOverlay: React$1.ForwardRefExoticComponent<Omit<Dialog$1.DialogOverlayProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const DialogContent: React$1.ForwardRefExoticComponent<Omit<Dialog$1.DialogContentProps & React$1.RefAttributes<HTMLDivElement> & {
    overlayClassName?: string;
    showCloseButton?: boolean;
    modal?: boolean;
    zoom?: boolean;
}, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const DialogHeader: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const DialogFooter: React$1.ForwardRefExoticComponent<Omit<React$1.ClassAttributes<HTMLDivElement> & React$1.HTMLAttributes<HTMLDivElement> & {
    showCloseButton?: boolean;
}, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const DialogTitle: React$1.ForwardRefExoticComponent<Omit<Dialog$1.DialogTitleProps & React$1.RefAttributes<HTMLHeadingElement>, "ref"> & React$1.RefAttributes<HTMLHeadingElement>>;
declare const DialogDescription: React$1.ForwardRefExoticComponent<Omit<Dialog$1.DialogDescriptionProps & React$1.RefAttributes<HTMLParagraphElement>, "ref"> & React$1.RefAttributes<HTMLParagraphElement>>;

declare function DropdownMenu({ ...props }: React$1.ComponentProps<typeof DropdownMenu$1.Root>): React$1.JSX.Element;
declare function DropdownMenuPortal({ ...props }: React$1.ComponentProps<typeof DropdownMenu$1.Portal>): React$1.JSX.Element;
declare const DropdownMenuTrigger: React$1.ForwardRefExoticComponent<Omit<DropdownMenu$1.DropdownMenuTriggerProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
declare const DropdownMenuContent: React$1.ForwardRefExoticComponent<Omit<DropdownMenu$1.DropdownMenuContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuGroup: React$1.ForwardRefExoticComponent<Omit<DropdownMenu$1.DropdownMenuGroupProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuItem: React$1.ForwardRefExoticComponent<Omit<DropdownMenu$1.DropdownMenuItemProps & React$1.RefAttributes<HTMLDivElement> & {
    inset?: boolean;
    variant?: "default" | "destructive";
}, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuCheckboxItem: React$1.ForwardRefExoticComponent<Omit<DropdownMenu$1.DropdownMenuCheckboxItemProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuRadioGroup: React$1.ForwardRefExoticComponent<Omit<DropdownMenu$1.DropdownMenuRadioGroupProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuRadioItem: React$1.ForwardRefExoticComponent<Omit<DropdownMenu$1.DropdownMenuRadioItemProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuLabel: React$1.ForwardRefExoticComponent<Omit<DropdownMenu$1.DropdownMenuLabelProps & React$1.RefAttributes<HTMLDivElement> & {
    inset?: boolean;
}, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuSeparator: React$1.ForwardRefExoticComponent<Omit<DropdownMenu$1.DropdownMenuSeparatorProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuShortcut: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLSpanElement>, HTMLSpanElement>, "ref"> & React$1.RefAttributes<HTMLSpanElement>>;
declare function DropdownMenuSub({ ...props }: React$1.ComponentProps<typeof DropdownMenu$1.Sub>): React$1.JSX.Element;
declare const DropdownMenuSubTrigger: React$1.ForwardRefExoticComponent<Omit<DropdownMenu$1.DropdownMenuSubTriggerProps & React$1.RefAttributes<HTMLDivElement> & {
    inset?: boolean;
}, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuSubContent: React$1.ForwardRefExoticComponent<Omit<DropdownMenu$1.DropdownMenuSubContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

/**
 * EmptyState (tyylikirjasto, RAS-1623): tyhjä tila on kehotus. Kertoo mitä
 * tässä näkyy, miksi se on tyhjä ja yhden toiminnon.
 */
interface EmptyStateProps extends Omit<React$1.ComponentProps<"div">, "title"> {
    icon?: React$1.ReactNode;
    title: React$1.ReactNode;
    /** Miksi tyhjä ja mitä seuraavaksi. */
    description?: React$1.ReactNode;
    /** Yksi toiminto (Button). */
    action?: React$1.ReactNode;
    density?: "default" | "compact";
}
declare function EmptyState({ icon, title, description, action, density, className, ...props }: EmptyStateProps): React$1.JSX.Element;

type InputProps = React$1.ComponentProps<"input">;
declare const Input: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>, "ref"> & React$1.RefAttributes<HTMLInputElement>>;

declare const Label: React$1.ForwardRefExoticComponent<Omit<Label$1.LabelProps & React$1.RefAttributes<HTMLLabelElement>, "ref"> & React$1.RefAttributes<HTMLLabelElement>>;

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
interface ListRowProps extends Omit<React$1.HTMLAttributes<HTMLElement>, "title" | "onSelect"> {
    as?: "li" | "div";
    leading?: React$1.ReactNode;
    title: React$1.ReactNode;
    description?: React$1.ReactNode;
    /** Merkit (Chip) otsikon perässä. */
    meta?: React$1.ReactNode;
    /** Toiminto oikealla (Button size="sm" tai xs). */
    action?: React$1.ReactNode;
    /** Arvo oikealla ennen toimintoa, esim. BigNumber size="sm" tai päivä. */
    trailing?: React$1.ReactNode;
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
declare function ListRow({ as: Comp, leading, title, description, meta, action, trailing, density, truncate, onSelect, href, selected, className, ...props }: ListRowProps): React$1.JSX.Element;

declare const noticeVariants: (props?: ({
    surface?: "card" | "muted" | null | undefined;
    size?: "default" | "sm" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare const noticeActionClass = "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-field border-0 px-3 py-0 text-sm font-medium no-underline transition-colors disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:size-3.5 [&_svg]:shrink-0 bg-card text-foreground ring-1 ring-inset ring-border hover:bg-muted hover:text-foreground";
declare const noticePrimaryActionClass = "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-field border-0 px-3 py-0 text-sm font-medium no-underline transition-colors disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:size-3.5 [&_svg]:shrink-0 bg-foreground text-background hover:bg-foreground/85 hover:text-background";
declare const noticeDestructiveActionClass = "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-field border-0 px-3 py-0 text-sm font-medium no-underline transition-colors disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:size-3.5 [&_svg]:shrink-0 bg-destructive text-white hover:bg-destructive/90 hover:text-white";
type NoticeTone = "warning" | "error" | "info" | "success" | "neutral";
interface NoticeProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "title"> {
    tone?: NoticeTone;
    surface?: "muted" | "card";
    size?: "default" | "sm";
    title?: React$1.ReactNode;
    /** Ikonikomponentti, valmis elementti tai false (ei ikonia). */
    icon?: React$1.ElementType | React$1.ReactElement | false | null;
    action?: React$1.ReactNode;
    onDismiss?: () => void;
    dismissLabel?: string;
    className?: string;
    children?: React$1.ReactNode;
}
declare function Notice({ tone, surface, size, title, icon, action, onDismiss, dismissLabel, className, children, ...props }: NoticeProps): React$1.JSX.Element;

/**
 * PageHeader (Suunta D): sivun ylin rivi. Pieni label kertoo, missä ollaan
 * ("Strategia · joulukuu"), ja otsikko on LAUSE, joka kertoo tilanteen
 * ("Kaksi julkaisua jäljessä. Kolme karusellia korjaa sen."). Ei koskaan
 * pelkkä sivun nimi.
 *
 * `search` on ⌘K-pillerin paikka (SearchPill), `actions` sivun
 * toiminnoille. Sivulla on enintään yksi oranssi (primary) toiminto.
 */
interface PageHeaderProps extends Omit<React$1.ComponentProps<"header">, "title"> {
    /** Missä ollaan, esim. "Etusivu" tai "Strategia · joulukuu". */
    label: React$1.ReactNode;
    /** Lause, joka kertoo tilanteen. */
    title: React$1.ReactNode;
    /** Valinnainen yksi rivi otsikon alla. */
    description?: React$1.ReactNode;
    /** Painikkeet oikealla (enintään yksi primary). */
    actions?: React$1.ReactNode;
    /** ⌘K-hakupilleri (SearchPill). */
    search?: React$1.ReactNode;
}
declare function PageHeader({ label, title, description, actions, search, className, ...props }: PageHeaderProps): React$1.JSX.Element;
interface SearchPillProps extends Omit<React$1.ComponentProps<"button">, "children"> {
    /** Näkyvä teksti; oletus "Hae". */
    label?: string;
    /** Pikanäppäimen merkintä; oletus "⌘K". */
    shortcut?: string;
}
/** ⌘K-hakupilleri PageHeaderin `search`-paikkaan. Avaa haun onClickillä. */
declare function SearchPill({ label, shortcut, className, ...props }: SearchPillProps): React$1.JSX.Element;

declare function Popover({ ...props }: React$1.ComponentProps<typeof Popover$1.Root>): React$1.JSX.Element;
declare const PopoverTrigger: React$1.ForwardRefExoticComponent<Omit<Popover$1.PopoverTriggerProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
declare const PopoverContent: React$1.ForwardRefExoticComponent<Omit<Popover$1.PopoverContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const PopoverAnchor: React$1.ForwardRefExoticComponent<Omit<Popover$1.PopoverAnchorProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const PopoverHeader: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const PopoverTitle: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const PopoverDescription: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLParagraphElement>, HTMLParagraphElement>, "ref"> & React$1.RefAttributes<HTMLParagraphElement>>;

/**
 * SegmentedControl (Suunta D): yksi valinta muutamasta näkymästä tai
 * suodattimesta (Kuukausi / Vuosi, Kaikki / Somen / Blogi). Semantiikka on
 * radiogroup: nuolinäppäimet siirtävät valintaa, Home ja End hyppäävät
 * päihin, ja vain valittu vaihtoehto on Tab-järjestyksessä (tai ensimmäinen
 * käytettävä, jos valittu on estetty).
 *
 * Kun vaihtoehtoja on yli viisi tai ne eivät mahdu riville, käytä Selectiä.
 */
interface SegmentedOption<V extends string> {
    value: V;
    label: React$1.ReactNode;
    icon?: React$1.ReactNode;
    disabled?: boolean;
    /** Pelkän ikonin vaihtoehdon nimi ruudunlukijalle. */
    "aria-label"?: string;
}
interface SegmentedControlProps<V extends string> {
    options: readonly SegmentedOption<V>[];
    value: V;
    onChange: (value: V) => void;
    /** Ryhmän nimi ruudunlukijalle, esim. "Näkymä". */
    "aria-label": string;
    size?: "sm" | "md";
    className?: string;
}
declare function SegmentedControl<V extends string>({ options, value, onChange, size, className, "aria-label": ariaLabel, }: SegmentedControlProps<V>): React$1.JSX.Element;

declare function Select({ ...props }: React$1.ComponentProps<typeof Select$1.Root>): React$1.JSX.Element;
declare const SelectGroup: React$1.ForwardRefExoticComponent<Omit<Select$1.SelectGroupProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SelectValue: React$1.ForwardRefExoticComponent<Omit<Select$1.SelectValueProps & React$1.RefAttributes<HTMLSpanElement>, "ref"> & React$1.RefAttributes<HTMLSpanElement>>;
declare const SelectTrigger: React$1.ForwardRefExoticComponent<Omit<Select$1.SelectTriggerProps & React$1.RefAttributes<HTMLButtonElement> & {
    size?: "sm" | "default";
}, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
declare const SelectContent: React$1.ForwardRefExoticComponent<Omit<Select$1.SelectContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SelectLabel: React$1.ForwardRefExoticComponent<Omit<Select$1.SelectLabelProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SelectItem: React$1.ForwardRefExoticComponent<Omit<Select$1.SelectItemProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SelectSeparator: React$1.ForwardRefExoticComponent<Omit<Select$1.SelectSeparatorProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SelectScrollUpButton: React$1.ForwardRefExoticComponent<Omit<Select$1.SelectScrollUpButtonProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SelectScrollDownButton: React$1.ForwardRefExoticComponent<Omit<Select$1.SelectScrollDownButtonProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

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
    children: React$1.ReactNode;
    "aria-label"?: string;
};
type SelectableTileProps = Common & (({
    href: string;
    onClick?: never;
} & Omit<RascalLinkProps, "href" | "className" | "children">) | ({
    href?: never;
    onClick: React$1.MouseEventHandler<HTMLButtonElement>;
} & Omit<React$1.ComponentProps<"button">, "className" | "children" | "onClick" | "type">));
declare function tileClass(selected: boolean | undefined, density?: "default" | "compact"): string;
declare function SelectableTile(props: SelectableTileProps): React$1.JSX.Element;

declare function Separator({ className, orientation, decorative, ...props }: React$1.ComponentProps<typeof Separator$1.Root>): React$1.JSX.Element;

declare function Skeleton({ className, ...props }: React.ComponentProps<"div">): React$1.JSX.Element;

/**
 * TrendLabel (Suunta D): suunta nuolena ja aina sanana. Väri, nuoli ja
 * teksti kertovat saman asian, joten tieto ei ole värin varassa.
 *
 *   <TrendLabel direction="up">Tahdissa</TrendLabel>
 *   <TrendLabel direction="flat" tone="warning">Vähän jäljessä</TrendLabel>
 *   <TrendLabel direction="down">Jäljessä</TrendLabel>
 */
type TrendDirection = "up" | "flat" | "down";
type TrendTone = "success" | "warning" | "destructive" | "neutral";
interface TrendLabelProps extends React$1.ComponentProps<"span"> {
    direction: TrendDirection;
    /** Oletus: up = success, flat = neutral, down = destructive. */
    tone?: TrendTone;
    size?: "sm" | "md";
    /** Sana tai lause, esim. "Tahdissa" tai "18 % enemmän kuin marraskuussa". */
    children: React$1.ReactNode;
}
declare function TrendLabel({ direction, tone, size, className, children, ...props }: TrendLabelProps): React$1.JSX.Element;

interface StatTileProps extends React$1.ComponentProps<"div"> {
    label: React$1.ReactNode;
    value: React$1.ReactNode;
    /** Tavoite tai kokonaismäärä luvun perässä: "6 / 12". */
    of?: React$1.ReactNode;
    unit?: React$1.ReactNode;
    /** Lisärivi luvun alla, esim. "Tahdissa olisi 7". */
    target?: React$1.ReactNode;
    trend?: {
        direction: TrendDirection;
        /** Sana tai lause: "Tahdissa", "18 % enemmän kuin lokakuussa". */
        text: React$1.ReactNode;
        /** Onko suunta hyvä asia. Oletus: up = hyvä, down = huono. */
        positive?: boolean;
        /** Ohittaa positive-päättelyn, esim. "warning" = vähän jäljessä. */
        tone?: TrendTone;
    };
}
declare function StatTile({ label, value, of, unit, target, trend, className, ...props }: StatTileProps): React$1.JSX.Element;

/**
 * StatusLine (tyylikirjasto, RAS-1623): tilanne 1–3 lauseella. "Mitä nyt
 * tapahtuu ja miksi" -kerros. Lause voi avata kohteensa pienellä
 * toiminnolla oikealla.
 */
interface StatusLineItem {
    key: string;
    icon?: React$1.ReactNode;
    text: React$1.ReactNode;
    action?: React$1.ReactNode;
}
interface StatusLineProps extends Omit<React$1.ComponentProps<"section">, "title"> {
    title: React$1.ReactNode;
    /** Yhden rivin selitys. */
    hint?: React$1.ReactNode;
    items: readonly StatusLineItem[];
    /** Enintään näin monta lausetta näytetään (oletus 3). */
    max?: number;
}
declare function StatusLine({ title, hint, items, max, className, ...props }: StatusLineProps): React$1.JSX.Element | null;

declare const Switch: React$1.ForwardRefExoticComponent<Omit<Switch$1.SwitchProps & React$1.RefAttributes<HTMLButtonElement> & {
    size?: "sm" | "default";
}, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;

declare const Textarea: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.TextareaHTMLAttributes<HTMLTextAreaElement>, HTMLTextAreaElement>, "ref"> & React$1.RefAttributes<HTMLTextAreaElement>>;

declare function TooltipProvider({ delayDuration, ...props }: React$1.ComponentProps<typeof Tooltip$1.Provider>): React$1.JSX.Element;
declare function Tooltip({ ...props }: React$1.ComponentProps<typeof Tooltip$1.Root>): React$1.JSX.Element;
declare const TooltipTrigger: React$1.ForwardRefExoticComponent<Omit<Tooltip$1.TooltipTriggerProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
declare const TooltipContent: React$1.ForwardRefExoticComponent<Omit<Tooltip$1.TooltipContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

export { ActionCard, type ActionCardProps, AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogMedia, AlertDialogOverlay, AlertDialogPortal, AlertDialogTitle, AlertDialogTrigger, Badge, type BadgeProps, BarChart, type BarChartProps, type BarDatum, BigNumber, type BigNumberProps, Button, type ButtonProps, type ButtonSize, type ButtonTextSize, type ButtonVariant, Card, type CardProps, type ChartSeries, type ChartTone, Checkbox, Chip, type ChipProps, type ChipTone, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger, DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuPortal, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger, EmptyState, type EmptyStateProps, Input, type InputProps, Label, type LegacyButtonVariant, LineChart, type LineChartProps, ListRow, type ListRowProps, Notice, type NoticeProps, type NoticeTone, type Oklch, PaceChart, type PaceChartProps, type PaceMarker, PageHeader, type PageHeaderProps, Popover, PopoverAnchor, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger, type RascalLinkComponent, type RascalLinkProps, RascalLinkProvider, SearchPill, type SearchPillProps, SegmentedControl, type SegmentedControlProps, type SegmentedOption, Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectScrollDownButton, SelectScrollUpButton, SelectSeparator, SelectTrigger, SelectValue, SelectableTile, type SelectableTileProps, Separator, Skeleton, StatTile, type StatTileProps, StatusLine, type StatusLineItem, type StatusLineProps, Switch, type TextButtonProps, Textarea, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, type TrendDirection, TrendLabel, type TrendLabelProps, type TrendTone, badgeVariants, barRatio, buttonVariants, chipVariants, cn, contrastRatio, cumulative, hexToLinearSrgb, linePath, noticeActionClass, noticeDestructiveActionClass, noticePrimaryActionClass, noticeVariants, oklchToLinearSrgb, parseOklch, relativeLuminance, seriesMax, tileClass, toneColor, useRascalLink };

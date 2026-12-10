import { ClassValue } from 'clsx';
import * as React$1 from 'react';
import { AlertDialog as AlertDialog$1, Checkbox as Checkbox$1, DropdownMenu as DropdownMenu$1, Label as Label$1, Popover as Popover$1, Select as Select$1, Separator as Separator$1, Dialog, Switch as Switch$1, Tabs as Tabs$1, Tooltip as Tooltip$1 } from 'radix-ui';
import * as class_variance_authority_types from 'class-variance-authority/types';
import { VariantProps } from 'class-variance-authority';
import { ColumnDef, SortingState, ColumnOrderState, VisibilityState } from '@tanstack/react-table';
export { ColumnDef, ColumnOrderState, SortingState, VisibilityState } from '@tanstack/react-table';
export { D as Dialog, a as DialogClose, b as DialogContent, c as DialogDescription, d as DialogFooter, e as DialogHeader, f as DialogOverlay, g as DialogPortal, h as DialogTitle, i as DialogTrigger } from './dialog-DpRR_Dfe.js';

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
 * AccountMenu (RAS-1641): tilivalikko ja tuotteen vaihto, sama kaikissa
 * Rascalin sovelluksissa. Järjestys on aina sama:
 *
 *   yritys → henkilö → Hallitse tiliä → brändit → tuotteet → Kirjaudu ulos
 *
 * Kirjasto ei hae mitään. Sovellus antaa profiilin, tuotteet ja brändit
 * (`@rascal/auth`: fetchProfile, fetchProducts) ja toiminnot.
 * Uloskirjautuminen on `onSignOut` (asiakas) tai `signOutAction`
 * (Next.js:n palvelintoiminto lomakkeella).
 */
declare const ACCOUNT_MANAGE_URL = "https://id.rascalai.fi/account";
interface AccountUser {
    name?: string | null;
    email?: string | null;
    avatarUrl?: string | null;
}
interface AccountCompany {
    name: string;
    logoUrl?: string | null;
}
interface AccountProduct {
    slug: string;
    name: string;
    href: string;
    icon?: React$1.ReactNode;
}
interface AccountBrand {
    id: string;
    name: string;
    /** Pieni merkki, esim. "Päätili" tai "Lisäbrändi". */
    tag?: string;
    logoUrl?: string | null;
}
interface AccountMenuLabels {
    manageAccount: string;
    brands: string;
    addBrand: string;
    products: string;
    signOut: string;
}
declare const DEFAULT_ACCOUNT_MENU_LABELS: AccountMenuLabels;
interface AccountMenuProps {
    /** Avaaja; oletus AccountAvatar. */
    children?: React$1.ReactNode;
    user: AccountUser;
    company?: AccountCompany | null;
    manageAccountHref?: string;
    /** "_blank" (oletus) avaa uuteen välilehteen, "_self" samaan. */
    manageAccountTarget?: "_blank" | "_self";
    products?: readonly AccountProduct[];
    currentProduct?: string;
    /** Brändin vaihto näkyy, kun brändejä on vähintään kaksi tai onAddBrand on annettu. */
    brands?: readonly AccountBrand[];
    currentBrandId?: string;
    switchingBrandId?: string | null;
    brandError?: string | null;
    onSwitchBrand?: (id: string) => void;
    onAddBrand?: () => void;
    onSignOut?: () => void;
    /** Next.js: palvelintoiminto, joka ajetaan lomakkeella. */
    signOutAction?: (formData: FormData) => void | Promise<void>;
    align?: "start" | "center" | "end";
    side?: "top" | "right" | "bottom" | "left";
    labels?: Partial<AccountMenuLabels>;
}
declare function AccountAvatar({ user, company, size, className, }: {
    user: AccountUser;
    company?: AccountCompany | null;
    size?: "sm" | "md";
    className?: string;
}): React$1.JSX.Element;
declare function AccountMenu({ children, user, company, manageAccountHref, manageAccountTarget, products, currentProduct, brands, currentBrandId, switchingBrandId, brandError, onSwitchBrand, onAddBrand, onSignOut, signOutAction, align, side, labels: labelsProp, }: AccountMenuProps): React$1.JSX.Element;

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
    variant?: "link" | "destructive" | "primary" | "secondary" | "ghost" | "success" | null | undefined;
    size?: "sm" | "md" | "icon" | "icon-xs" | "icon-sm" | "icon-lg" | "xs" | "lg" | null | undefined;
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
    variant?: "link" | "default" | "destructive" | "secondary" | "ghost" | "outline" | null | undefined;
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
    tone?: "destructive" | "primary" | "success" | "warning" | "neutral" | "info" | null | undefined;
    size?: "sm" | "md" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface ChipProps extends React$1.ComponentProps<"span"> {
    tone?: ChipTone;
    size?: "sm" | "md";
    icon?: React$1.ReactNode;
}
declare function Chip({ tone, size, icon, className, children, ...props }: ChipProps): React$1.JSX.Element;

/**
 * Pagination (RAS-1641): listan sivutus. Vasemmalla mitä näytetään
 * ("21–40 / 134"), oikealla Edellinen ja Seuraava sekä sivunumerot, kun
 * sivuja on muutama. Sivut ovat 1-pohjaisia.
 *
 * Tekstit ovat suomeksi; `labels` vaihtaa ne (i18n sovelluksesta).
 */
interface PaginationLabels {
    /** Näkyvä teksti; ruudunlukijan nimi tulee tästä, jos se on merkkijono. */
    previous: React$1.ReactNode;
    next: React$1.ReactNode;
    /** "21–40 / 134" */
    range: (from: number, to: number, total: number) => React$1.ReactNode;
    page: (page: number) => string;
    nav: string;
    /** Rivimäärävalitsimen nimi, esim. "Rivejä sivulla". */
    pageSize: string;
}
declare const DEFAULT_PAGINATION_LABELS: PaginationLabels;
interface PaginationProps extends Omit<React$1.ComponentProps<"nav">, "onChange"> {
    page: number;
    pageSize: number;
    total: number;
    onPageChange: (page: number) => void;
    labels?: Partial<PaginationLabels>;
    /** Montako sivunumeroa enintään näytetään; 0 piilottaa numerot. */
    maxPageButtons?: number;
    /** Rivimäärävaihtoehdot (esim. [25, 50, 100]); näkyy kun onPageSizeChange on annettu. */
    pageSizeOptions?: readonly number[];
    onPageSizeChange?: (pageSize: number) => void;
}
/** Sivunumerot ja aukot ("…"), aina mukana ensimmäinen ja viimeinen. */
declare function pageWindow(page: number, pageCount: number, max: number): Array<number | "gap">;
declare function Pagination({ page, pageSize, total, onPageChange, labels: labelsProp, maxPageButtons, pageSizeOptions, onPageSizeChange, className, ...props }: PaginationProps): React$1.JSX.Element;

/**
 * DataTable (RAS-1641): lista, jossa on lajittelu, sivutus ja valinta.
 * Rakennettu TanStack Tablen päälle.
 *
 * Kaksi tilaa:
 * - Palvelin (CRM): anna `sorting` + `onSortingChange` ja `page`,
 *   `pageSize`, `totalCount` + `onPageChange`. Data on valmiiksi yhden
 *   sivun mittainen ja järjestetty.
 * - Selain: jätä nämä pois, niin taulukko lajittelee ja sivuttaa itse
 *   (`pageSize` riittää sivutukseen).
 *
 * Rivin klikkaus ei laukea, kun painetaan rivin sisällä olevaa painiketta,
 * linkkiä, kenttää tai elementtiä, jolla on `data-no-row-click`.
 *
 * Sarakkeen `meta.headerClassName` ja `meta.cellClassName` lisäävät luokat
 * otsikkoon ja soluihin (esim. `text-right numeric`).
 */
declare module "@tanstack/react-table" {
    interface ColumnMeta<TData, TValue> {
        headerClassName?: string;
        cellClassName?: string;
    }
}

interface DataTableProps<TData> {
    columns: ColumnDef<TData, any>[];
    data: TData[];
    /** Rivin pysyvä tunniste valintaa varten; oletus rivin indeksi. */
    getRowId?: (row: TData, index: number) => string;
    sorting?: SortingState;
    onSortingChange?: (sorting: SortingState) => void;
    page?: number;
    pageSize?: number;
    totalCount?: number;
    onPageChange?: (page: number) => void;
    onPageSizeChange?: (pageSize: number) => void;
    pageSizeOptions?: readonly number[];
    paginationLabels?: Partial<PaginationLabels>;
    enableSelection?: boolean;
    selectedIds?: readonly string[];
    onSelectionChange?: (ids: string[]) => void;
    selectAllLabel?: string;
    selectRowLabel?: string;
    onRowClick?: (row: TData) => void;
    getRowClassName?: (row: TData) => string | undefined;
    /** Sarakkeiden järjestys (sarakkeiden id:t); sovellus tallentaa. */
    columnOrder?: ColumnOrderState;
    /** Piilotetut sarakkeet: { [id]: false }. */
    columnVisibility?: VisibilityState;
    /** Solut yhdellä rivillä (tiheät listat); oletus rivitys sallittu. */
    nowrap?: boolean;
    /** Otsikkorivi pysyy ylhäällä, kun taulukon kehys vierii. */
    stickyHeader?: boolean;
    loading?: boolean;
    emptyMessage?: React$1.ReactNode;
    className?: string;
}
/** Painettiinko rivin sisällä olevaa omaa toimintoa? */
declare function isInteractiveTarget(target: EventTarget | null, row: HTMLElement): boolean;
declare function DataTable<TData>({ columns, data, getRowId, sorting: sortingProp, onSortingChange, page, pageSize, totalCount, onPageChange, onPageSizeChange, pageSizeOptions, paginationLabels, enableSelection, selectedIds, onSelectionChange, selectAllLabel, selectRowLabel, onRowClick, getRowClassName, columnOrder, columnVisibility, nowrap, stickyHeader, loading, emptyMessage, className, }: DataTableProps<TData>): React$1.JSX.Element;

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
 * NotificationBell (RAS-1641): ilmoituskello ja lista, sama kaikissa
 * sovelluksissa. Kirjasto ei hae mitään: sovellus antaa ilmoitukset,
 * lukemattomien määrän ja toiminnot (React Query, realtime).
 *
 * - Laskuri näyttää "99+" yli 99:n.
 * - Rivin painallus merkitsee luetuksi (`onOpenItem`) ja sulkee listan;
 *   rivin linkki tulee `href`istä.
 * - `tone="sidebar"` tummaan sivupalkkiin, `"default"` vaaleaan yläpalkkiin.
 */
interface NotificationItem {
    id: string;
    title: React$1.ReactNode;
    body?: React$1.ReactNode;
    createdAt: Date | string;
    read?: boolean;
    href?: string;
    /** Tyypin ikoni rivin alussa (lucide). */
    icon?: React$1.ReactNode;
}
interface NotificationBellLabels {
    title: string;
    bell: (unread: number) => string;
    empty: string;
    markAllRead: string;
    dismiss: string;
    loading: string;
}
declare const DEFAULT_NOTIFICATION_LABELS: NotificationBellLabels;
interface NotificationBellProps {
    items: readonly NotificationItem[];
    unreadCount: number;
    onOpenItem?: (item: NotificationItem) => void;
    onDismiss?: (item: NotificationItem) => void;
    onMarkAllRead?: () => void;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    tone?: "default" | "sidebar";
    side?: "top" | "right" | "bottom" | "left";
    align?: "start" | "center" | "end";
    labels?: Partial<NotificationBellLabels>;
    /** Oletus: suhteellinen aika ("5 min sitten"), yli viikon vanhat päivämääränä. */
    formatDate?: (date: Date) => string;
    loading?: boolean;
    /** Virheteksti listan paikalle, esim. "Ilmoitusten haku epäonnistui." */
    error?: React$1.ReactNode;
    className?: string;
}
/** "juuri nyt", "5 min sitten", "3 t sitten", "2 pv sitten", sitten päivämäärä. */
declare function formatRelativeTime(date: Date, now?: Date): string;
declare function formatNotificationDate(date: Date): string;
declare function NotificationBell({ items, unreadCount, onOpenItem, onDismiss, onMarkAllRead, open: openProp, onOpenChange, tone, side, align, labels: labelsProp, formatDate, loading, error, className, }: NotificationBellProps): React$1.JSX.Element;

/**
 * PageContainer: sivun sisällön leveys ja keskitys. Leveällä näytöllä
 * sisältö pysyy keskellä eikä veny koko ikkunan levyiseksi.
 *
 * Viisi leveyttä, jotka kattavat Rascal AI:n ja CRM:n sivut (tokenit
 * `--container-page-*` theme.css:ssä, luokat `max-w-page-*`):
 * - `narrow` 768 px: lomakkeet ja luettava teksti
 * - `compact` 1152 px: tavallinen sivu Rascal AI:ssa
 * - `default` 1280 px: CRM:n sivut ja yleisnäkymä, Rascal AI:n analytiikka
 * - `wide` 1440 px: Rascal AI:n dashboard
 * - `full` 1700 px: sisällön työtilat (julkaisut, blogi, brändi)
 *
 *   <PageContainer>
 *     <PageHeader label="Asiakkaat" title="6 yritystä ja 10 kontaktia." />
 *     …
 *   </PageContainer>
 *
 * Sivun reunus (padding) on sovelluksen kehyksen, ei tämän.
 */
type PageWidth = "narrow" | "compact" | "default" | "wide" | "full";
declare const PAGE_WIDTH_CLASS: Record<PageWidth, string>;
interface PageContainerProps extends React$1.ComponentProps<"div"> {
    /** Sisällön enimmäisleveys. Oletus 1280 px. */
    width?: PageWidth;
}
declare const PageContainer: React$1.ForwardRefExoticComponent<Omit<PageContainerProps, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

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
 * SearchInput (RAS-1641): hakukenttä listan tai asetusten päällä.
 * Suurennuslasi vasemmalla, tyhjennys oikealla kun kentässä on tekstiä.
 * Escape tyhjentää. `onValueChange` saa pelkän arvon; `debounceMs`
 * viivästää sitä (palvelinhaku listan päällä), tyhjennys menee heti.
 *
 * Koko sovelluksen haku on CommandPalette (⌘K), ei tämä.
 */
interface SearchInputProps extends Omit<React$1.ComponentProps<"input">, "type" | "size"> {
    onValueChange?: (value: string) => void;
    /** Viive millisekunteina ennen onValueChangea; oletus 0. */
    debounceMs?: number;
    /** Tyhjennä-painikkeen nimi ruudunlukijalle. */
    clearLabel?: string;
    size?: "sm" | "md";
}
declare const SearchInput: React$1.ForwardRefExoticComponent<Omit<SearchInputProps, "ref"> & React$1.RefAttributes<HTMLInputElement>>;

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

/**
 * Sheet (RAS-1641): paneeli, joka liukuu ruudun reunasta.
 *
 * - `side="bottom"`: mobiilin alapaneeli (lisävalikko, uusi julkaisu).
 *   Kahva ylhäällä, enintään 85 % ruudun korkeudesta, turva-alue alhaalla.
 * - `side="right"` (oletus) / `"left"`: sivupaneeli lomakkeelle tai
 *   yksityiskohdille (esim. mediaseurannan julkaisulomake).
 *
 * Radix Dialog: fokus pysyy paneelissa ja palaa avaajaan, Escape ja
 * taustan painallus sulkevat, sivun vieritys lukittuu.
 */
declare function Sheet(props: React$1.ComponentProps<typeof Dialog.Root>): React$1.JSX.Element;
declare const SheetTrigger: React$1.ForwardRefExoticComponent<Omit<Dialog.DialogTriggerProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
declare const SheetClose: React$1.ForwardRefExoticComponent<Omit<Dialog.DialogCloseProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
declare const SheetOverlay: React$1.ForwardRefExoticComponent<Omit<Dialog.DialogOverlayProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const sideClass: {
    readonly right: "inset-y-0 right-0 h-full w-full border-l sm:max-w-md data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right";
    readonly left: "inset-y-0 left-0 h-full w-full border-r sm:max-w-md data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left";
    readonly bottom: "inset-x-0 bottom-0 max-h-[85dvh] rounded-t-card border-t pb-[env(safe-area-inset-bottom)] data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom";
};
interface SheetContentProps extends React$1.ComponentProps<typeof Dialog.Content> {
    side?: keyof typeof sideClass;
    showCloseButton?: boolean;
    /** Alapaneelin kahva; oletus näkyy alapaneelissa. */
    showHandle?: boolean;
    closeLabel?: string;
    overlayClassName?: string;
}
declare const SheetContent: React$1.ForwardRefExoticComponent<Omit<SheetContentProps, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare function SheetHeader({ className, ...props }: React$1.ComponentProps<"div">): React$1.JSX.Element;
declare function SheetBody({ className, ...props }: React$1.ComponentProps<"div">): React$1.JSX.Element;
declare function SheetFooter({ className, ...props }: React$1.ComponentProps<"div">): React$1.JSX.Element;
declare const SheetTitle: React$1.ForwardRefExoticComponent<Omit<Dialog.DialogTitleProps & React$1.RefAttributes<HTMLHeadingElement>, "ref"> & React$1.RefAttributes<HTMLHeadingElement>>;
declare const SheetDescription: React$1.ForwardRefExoticComponent<Omit<Dialog.DialogDescriptionProps & React$1.RefAttributes<HTMLParagraphElement>, "ref"> & React$1.RefAttributes<HTMLParagraphElement>>;

/**
 * Sidebar (RAS-1641): sovelluksen sivupalkki ja navigaatiorivit, sama
 * kaikissa Rascalin sovelluksissa.
 *
 * Kirjasto hoitaa ulkoasun ja käytöksen: kapea (70 px) ja leveä (240 px)
 * tila, `--sidebar-width` sisällön marginaalia varten, osiot otsikoineen,
 * aktiivinen rivi, laskurit, Beta-merkki ja vihjeet kapeassa tilassa.
 * Sovellus antaa rivit, oikeudet, laskurien luvut ja reitin.
 *
 * Laajennus:
 * - `expand="toggle"` (oletus): käyttäjä avaa ja sulkee napista, valinta
 *   muistetaan (`storageKey`).
 * - `expand="hover"`: palkki on kapea ja levenee hiiren alla.
 * `holdOpen(true)` pitää palkin auki (esim. esittelykierros).
 *
 *   <SidebarProvider storageKey="rascal-sidebar-collapsed">
 *     <Sidebar aria-label="Päävalikko">
 *       <SidebarHeader>…</SidebarHeader>
 *       <SidebarContent>
 *         <SidebarSection title="Markkinointi">
 *           <SidebarItem href="/posts" icon={<FileText />} label="Julkaisut"
 *             active={isActivePath(pathname, "/posts")} badge={3} />
 *         </SidebarSection>
 *       </SidebarContent>
 *       <SidebarFooter>…</SidebarFooter>
 *     </Sidebar>
 *     <main className="md:ml-[var(--sidebar-width)]">…</main>
 *   </SidebarProvider>
 *
 * Sivupalkki näkyy vain md-leveydestä ylöspäin. Mobiilissa navigaatio on
 * sovelluksen alapalkki ja Sheet side="bottom".
 */
declare const SIDEBAR_WIDTH_COLLAPSED = 70;
declare const SIDEBAR_WIDTH_EXPANDED = 240;
/** Onko `href` aktiivinen polulla? "/" vain tarkalla osumalla, muut etuliitteellä. */
declare function isActivePath(pathname: string, href: string, options?: {
    exact?: boolean;
    matchPaths?: readonly string[];
}): boolean;
/**
 * Paras osuma useasta rivistä: tarkka osuma voittaa, muuten pisin
 * etuliite. Palauttaa voittajan hrefin tai null.
 */
declare function bestActiveHref(pathname: string, hrefs: readonly string[]): string | null;
interface SidebarContextValue {
    /** Onko palkki näkyvästi kapea juuri nyt. */
    collapsed: boolean;
    /** Käyttäjän valinta (toggle-tila). */
    pinnedCollapsed: boolean;
    setPinnedCollapsed: (collapsed: boolean) => void;
    toggle: () => void;
    expand: "toggle" | "hover";
    setHovered: (hovered: boolean) => void;
    holdOpen: (hold: boolean) => void;
}
declare function useSidebar(): SidebarContextValue;
interface SidebarProviderProps {
    children: React$1.ReactNode;
    expand?: "toggle" | "hover";
    defaultCollapsed?: boolean;
    /** localStorage-avain toggle-valinnalle; ilman avainta ei muisteta. */
    storageKey?: string;
    /** false: palkki on piilossa (esim. asetussivu), leveys 0. */
    visible?: boolean;
    /**
     * Kirjoittaako palkki globaalin `--sidebar-width`-muuttujan. false
     * esimerkkipalkeille (katalogi), jotka eivät ole sovelluksen oma palkki.
     */
    cssVar?: boolean;
}
declare function SidebarProvider({ children, expand, defaultCollapsed, storageKey, visible, cssVar, }: SidebarProviderProps): React$1.JSX.Element;
interface SidebarProps extends React$1.ComponentProps<"aside"> {
    "aria-label": string;
}
declare function Sidebar({ className, children, ...props }: SidebarProps): React$1.JSX.Element;
declare function SidebarHeader({ className, ...props }: React$1.ComponentProps<"div">): React$1.JSX.Element;
declare function SidebarContent({ className, ...props }: React$1.ComponentProps<"nav">): React$1.JSX.Element;
declare function SidebarFooter({ className, ...props }: React$1.ComponentProps<"div">): React$1.JSX.Element;
interface SidebarSectionProps extends Omit<React$1.ComponentProps<"div">, "title"> {
    title?: React$1.ReactNode;
    /** Voiko osion avata ja sulkea otsikosta. */
    collapsible?: boolean;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
}
declare function SidebarSection({ title, collapsible, open: openProp, defaultOpen, onOpenChange, className, children, ...props }: SidebarSectionProps): React$1.JSX.Element;
interface SidebarItemProps extends Omit<React$1.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
    /** Ilman hrefiä rivi on painike (onClick). */
    href?: string;
    icon: React$1.ReactNode;
    label: string;
    active?: boolean;
    /** Laskuri, esim. lukemattomat. 0 tai undefined piilottaa. */
    badge?: number;
    /** Pieni merkki, esim. "Beta". */
    tag?: string;
    /** Ulkoinen linkki: tavallinen <a> uuteen välilehteen. */
    external?: boolean;
    tourId?: string;
}
declare const SidebarItem: React$1.ForwardRefExoticComponent<SidebarItemProps & React$1.RefAttributes<HTMLElement>>;
declare function SidebarCollapseButton({ expandLabel, collapseLabel, className, }: {
    expandLabel?: string;
    collapseLabel?: string;
    className?: string;
}): React$1.JSX.Element | null;
/** Organisaation tunnus palkin yläosaan: logo tai alkukirjain, nimi ja lisärivi. */
declare function SidebarBrand({ name, logoUrl, subtitle, className, }: {
    name: string;
    logoUrl?: string | null;
    subtitle?: string;
    className?: string;
}): React$1.JSX.Element;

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

/**
 * Table (RAS-1641): taulukon perusosat. Kortin sisällä litteä, rivit
 * erotetaan ohuella reunalla, otsikkorivi on pieni ja harmaa. Kapealla
 * ruudulla taulukko vierii vaakaan omassa kehyksessään.
 *
 * Valmis lista sivutuksella, lajittelulla ja valinnalla: DataTable.
 */
declare const Table: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.TableHTMLAttributes<HTMLTableElement>, HTMLTableElement>, "ref"> & React$1.RefAttributes<HTMLTableElement>>;
declare const TableHeader: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLTableSectionElement>, HTMLTableSectionElement>, "ref"> & React$1.RefAttributes<HTMLTableSectionElement>>;
declare const TableBody: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLTableSectionElement>, HTMLTableSectionElement>, "ref"> & React$1.RefAttributes<HTMLTableSectionElement>>;
declare const TableFooter: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLTableSectionElement>, HTMLTableSectionElement>, "ref"> & React$1.RefAttributes<HTMLTableSectionElement>>;
declare const TableRow: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLTableRowElement>, HTMLTableRowElement>, "ref"> & React$1.RefAttributes<HTMLTableRowElement>>;
declare const TableHead: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.ThHTMLAttributes<HTMLTableHeaderCellElement>, HTMLTableHeaderCellElement>, "ref"> & React$1.RefAttributes<HTMLTableCellElement>>;
declare const TableCell: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.TdHTMLAttributes<HTMLTableDataCellElement>, HTMLTableDataCellElement>, "ref"> & React$1.RefAttributes<HTMLTableCellElement>>;
declare const TableCaption: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLElement>, HTMLElement>, "ref"> & React$1.RefAttributes<HTMLTableCaptionElement>>;

type TabCountTone = "muted" | "primary";
declare function Tabs({ className, ...props }: React$1.ComponentProps<typeof Tabs$1.Root>): React$1.JSX.Element;
declare const TabsList: React$1.ForwardRefExoticComponent<Omit<Tabs$1.TabsListProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
interface TabsTriggerProps extends React$1.ComponentProps<typeof Tabs$1.Trigger> {
    /** Pieni luku otsikon perässä, esim. odottavien määrä. */
    count?: number;
    /** "primary" kun luku vaatii toimia (odottaa hyväksyntää). */
    countTone?: TabCountTone;
}
declare const TabsTrigger: React$1.ForwardRefExoticComponent<Omit<TabsTriggerProps, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
declare const TabsContent: React$1.ForwardRefExoticComponent<Omit<Tabs$1.TabsContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
interface NavTabItem {
    href: string;
    label: React$1.ReactNode;
    icon?: React$1.ReactNode;
    count?: number;
    countTone?: TabCountTone;
    /** Aktiivisuus tulee sovelluksen reitittimeltä. */
    active?: boolean;
}
interface NavTabsProps extends React$1.ComponentProps<"nav"> {
    items: readonly NavTabItem[];
    /** Navigaation nimi ruudunlukijalle, esim. "Julkaisut". */
    "aria-label": string;
}
declare function NavTabs({ items, className, ...props }: NavTabsProps): React$1.JSX.Element;

declare const Textarea: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.TextareaHTMLAttributes<HTMLTextAreaElement>, HTMLTextAreaElement>, "ref"> & React$1.RefAttributes<HTMLTextAreaElement>>;

declare function TooltipProvider({ delayDuration, ...props }: React$1.ComponentProps<typeof Tooltip$1.Provider>): React$1.JSX.Element;
declare function Tooltip({ ...props }: React$1.ComponentProps<typeof Tooltip$1.Root>): React$1.JSX.Element;
declare const TooltipTrigger: React$1.ForwardRefExoticComponent<Omit<Tooltip$1.TooltipTriggerProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
declare const TooltipContent: React$1.ForwardRefExoticComponent<Omit<Tooltip$1.TooltipContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

export { ACCOUNT_MANAGE_URL, AccountAvatar, type AccountBrand, type AccountCompany, AccountMenu, type AccountMenuLabels, type AccountMenuProps, type AccountProduct, type AccountUser, ActionCard, type ActionCardProps, AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogMedia, AlertDialogOverlay, AlertDialogPortal, AlertDialogTitle, AlertDialogTrigger, Badge, type BadgeProps, BarChart, type BarChartProps, type BarDatum, BigNumber, type BigNumberProps, Button, type ButtonProps, type ButtonSize, type ButtonTextSize, type ButtonVariant, Card, type CardProps, type ChartSeries, type ChartTone, Checkbox, Chip, type ChipProps, type ChipTone, DEFAULT_ACCOUNT_MENU_LABELS, DEFAULT_NOTIFICATION_LABELS, DEFAULT_PAGINATION_LABELS, DataTable, type DataTableProps, DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuPortal, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger, EmptyState, type EmptyStateProps, Input, type InputProps, Label, type LegacyButtonVariant, LineChart, type LineChartProps, ListRow, type ListRowProps, type NavTabItem, NavTabs, type NavTabsProps, Notice, type NoticeProps, type NoticeTone, NotificationBell, type NotificationBellLabels, type NotificationBellProps, type NotificationItem, type Oklch, PAGE_WIDTH_CLASS, PaceChart, type PaceChartProps, type PaceMarker, PageContainer, type PageContainerProps, PageHeader, type PageHeaderProps, type PageWidth, Pagination, type PaginationLabels, type PaginationProps, Popover, PopoverAnchor, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger, type RascalLinkComponent, type RascalLinkProps, RascalLinkProvider, SIDEBAR_WIDTH_COLLAPSED, SIDEBAR_WIDTH_EXPANDED, SearchInput, type SearchInputProps, SearchPill, type SearchPillProps, SegmentedControl, type SegmentedControlProps, type SegmentedOption, Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectScrollDownButton, SelectScrollUpButton, SelectSeparator, SelectTrigger, SelectValue, SelectableTile, type SelectableTileProps, Separator, Sheet, SheetBody, SheetClose, SheetContent, type SheetContentProps, SheetDescription, SheetFooter, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger, Sidebar, SidebarBrand, SidebarCollapseButton, SidebarContent, SidebarFooter, SidebarHeader, SidebarItem, type SidebarItemProps, type SidebarProps, SidebarProvider, type SidebarProviderProps, SidebarSection, type SidebarSectionProps, Skeleton, StatTile, type StatTileProps, StatusLine, type StatusLineItem, type StatusLineProps, Switch, type TabCountTone, Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow, Tabs, TabsContent, TabsList, TabsTrigger, type TabsTriggerProps, type TextButtonProps, Textarea, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, type TrendDirection, TrendLabel, type TrendLabelProps, type TrendTone, badgeVariants, barRatio, bestActiveHref, buttonVariants, chipVariants, cn, contrastRatio, cumulative, formatNotificationDate, formatRelativeTime, hexToLinearSrgb, isActivePath, isInteractiveTarget, linePath, noticeActionClass, noticeDestructiveActionClass, noticePrimaryActionClass, noticeVariants, oklchToLinearSrgb, pageWindow, parseOklch, relativeLuminance, seriesMax, tileClass, toneColor, useRascalLink, useSidebar };

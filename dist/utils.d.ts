import { ClassValue } from 'clsx';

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

export { type Oklch, barRatio, cn, contrastRatio, cumulative, hexToLinearSrgb, linePath, oklchToLinearSrgb, parseOklch, relativeLuminance, seriesMax };

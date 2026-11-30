/**
 * Kaavioiden geometria (tyylikirjasto, RAS-1623). Puhtaat funktiot, jotka
 * muuttavat luvut SVG-poluiksi viewBoxissa 0..1 (x oikealle, y alas).
 * Kaaviopohjat (ui/chart.tsx) piirtävät polut `preserveAspectRatio="none"`
 * -tilassa, joten ne venyvät mihin tahansa leveyteen.
 */

const fmt = (n: number) => Number(n.toFixed(4));

/** Suurin arvo kaikista sarjoista, vähintään 1 (ei nollalla jakoa). */
export function seriesMax(series: ReadonlyArray<readonly number[]>): number {
  let max = 1;
  for (const values of series) for (const v of values) if (v > max) max = v;
  return max;
}

/**
 * Viivan polku. Pisteet jaetaan tasavälein koko leveydelle; yksi piste
 * piirretään vaakaviivana, tyhjä sarja tyhjänä polkuna.
 */
export function linePath(values: readonly number[], max: number): string {
  if (!values.length) return "";
  const y = (v: number) => fmt(1 - Math.max(0, v) / max);
  if (values.length === 1) return `M0,${y(values[0]!)} L1,${y(values[0]!)}`;
  const step = 1 / (values.length - 1);
  return values
    .map((v, i) => `${i === 0 ? "M" : "L"}${fmt(i * step)},${y(v)}`)
    .join(" ");
}

/** Kertymä: juokseva summa. */
export function cumulative(values: readonly number[]): number[] {
  let sum = 0;
  return values.map((v) => (sum += v));
}

/** Palkin korkeus osuutena (0..1). */
export function barRatio(value: number, max: number): number {
  if (max <= 0) return 0;
  return fmt(Math.min(1, Math.max(0, value / max)));
}

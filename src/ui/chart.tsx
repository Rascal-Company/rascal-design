import * as React from "react";
import { cn } from "../lib/utils";
import { barRatio, linePath, seriesMax } from "../lib/chartGeometry";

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

export type ChartTone =
  | "primary"
  | "chart-1"
  | "chart-2"
  | "chart-3"
  | "chart-4"
  | "chart-5"
  | "chart-6"
  | "success"
  | "warning"
  | "destructive"
  | "muted";

export function toneColor(tone: ChartTone): string {
  return tone === "muted" ? "var(--muted-foreground)" : `var(--${tone})`;
}

export interface ChartSeries {
  id: string;
  label: string;
  values: readonly number[];
  tone?: ChartTone;
  /** Katkoviiva: vertailu, tavoite tai ennuste. */
  dashed?: boolean;
}

function Legend({ series }: { series: readonly ChartSeries[] }) {
  return (
    <ul className="m-0 flex list-none flex-wrap gap-x-4 gap-y-1 p-0">
      {series.map((s, i) => (
        <li
          key={s.id}
          className="flex items-center gap-1.5 text-caption text-muted-foreground"
        >
          <svg width="16" height="6" aria-hidden="true" className="shrink-0">
            <line
              x1="0"
              y1="3"
              x2="16"
              y2="3"
              stroke={toneColor(
                s.tone ?? (`chart-${(i % 6) + 1}` as ChartTone),
              )}
              strokeWidth={2}
              strokeDasharray={s.dashed ? "3 3" : undefined}
            />
          </svg>
          {s.label}
        </li>
      ))}
    </ul>
  );
}

export interface LineChartProps extends React.ComponentProps<"figure"> {
  series: readonly ChartSeries[];
  /** Sanallinen yhteenveto ruudunlukijalle, esim. "Näyttökerrat nousivat 1 200:sta 1 900:aan". */
  label: string;
  height?: number;
  /** x-akselin päätypisteiden nimet, esim. ["1.11.", "30.11."]. */
  xLabels?: readonly [string, string];
  legend?: boolean;
}

export function LineChart({
  series,
  label,
  height = 96,
  xLabels,
  legend = true,
  className,
  ...props
}: LineChartProps) {
  const max = seriesMax(series.map((s) => s.values));
  return (
    <figure
      data-slot="line-chart"
      className={cn("m-0 flex flex-col gap-2", className)}
      {...props}
    >
      <div
        role="img"
        aria-label={label}
        className="relative"
        style={{ height }}
      >
        <svg
          viewBox="0 0 1 1"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <line
            x1="0"
            y1="1"
            x2="1"
            y2="1"
            stroke="var(--border)"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
          {series.map((s, i) => (
            <path
              key={s.id}
              d={linePath(s.values, max)}
              fill="none"
              stroke={toneColor(
                s.tone ?? (`chart-${(i % 6) + 1}` as ChartTone),
              )}
              strokeWidth={s.dashed ? 1.25 : 2}
              strokeDasharray={s.dashed ? "4 4" : undefined}
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
      </div>
      {xLabels && (
        <div
          aria-hidden="true"
          className="flex justify-between text-caption tabular-nums text-muted-foreground"
        >
          <span>{xLabels[0]}</span>
          <span>{xLabels[1]}</span>
        </div>
      )}
      {legend && series.length > 1 && <Legend series={series} />}
    </figure>
  );
}

export interface BarDatum {
  key: string;
  /** Palkin nimi akselilla, esim. "LinkedIn" tai "vk 47". */
  label: string;
  value: number;
  /** Näytettävä arvo; oletuksena luku sellaisenaan. */
  valueLabel?: string;
  tone?: ChartTone;
}

export interface BarChartProps extends React.ComponentProps<"figure"> {
  bars: readonly BarDatum[];
  label: string;
  height?: number;
  tone?: ChartTone;
}

export function BarChart({
  bars,
  label,
  height = 96,
  tone = "chart-1",
  className,
  ...props
}: BarChartProps) {
  const max = Math.max(1, ...bars.map((b) => b.value));
  return (
    <figure
      data-slot="bar-chart"
      aria-label={label}
      className={cn("m-0 flex flex-col gap-1", className)}
      {...props}
    >
      <ul
        className="m-0 flex list-none items-end gap-1.5 p-0"
        style={{ height }}
      >
        {bars.map((b) => (
          <li
            key={b.key}
            className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1"
          >
            <span className="text-caption font-medium tabular-nums text-foreground">
              {b.valueLabel ?? b.value}
            </span>
            <span
              aria-hidden="true"
              className="w-full max-w-10 rounded-t-sm"
              style={{
                height: `${barRatio(b.value, max) * 100}%`,
                minHeight: b.value > 0 ? 2 : 0,
                background: toneColor(b.tone ?? tone),
              }}
            />
            <span className="sr-only">{b.label}</span>
          </li>
        ))}
      </ul>
      <div
        aria-hidden="true"
        className="flex gap-1.5 border-t border-border pt-1"
      >
        {bars.map((b) => (
          <span
            key={b.key}
            className="min-w-0 flex-1 truncate text-center text-caption text-muted-foreground"
          >
            {b.label}
          </span>
        ))}
      </div>
    </figure>
  );
}

export interface PaceMarker {
  key: string;
  /** Sijainti viewBoxissa 0..1. */
  x: number;
  y: number;
  label: string;
}

export interface PaceChartProps extends React.ComponentProps<"figure"> {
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
  legend?: { actual: string; pace: string };
}

/** Kertymä tahtiviivaa vasten (tavoitekäyrä). */
export function PaceChart({
  actualPath,
  pacePath,
  markers = [],
  tone = "primary",
  height = 72,
  legend,
  label,
  className,
  ...props
}: PaceChartProps) {
  const color = toneColor(tone);
  return (
    <figure
      data-slot="pace-chart"
      aria-label={label}
      className={cn("m-0 flex flex-col gap-2", className)}
      {...props}
    >
      <div className="relative" style={{ height }}>
        <svg
          viewBox="0 0 1 1"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <path
            d={pacePath}
            fill="none"
            stroke="var(--muted-foreground)"
            strokeWidth={1.25}
            strokeDasharray="4 4"
            vectorEffect="non-scaling-stroke"
            opacity={0.7}
          />
          <path
            d={actualPath}
            fill="none"
            stroke={color}
            strokeWidth={2}
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {markers.map((m) => (
          <span
            key={m.key}
            role="img"
            aria-label={m.label}
            title={m.label}
            className="absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-card ring-2"
            style={
              {
                left: `${m.x * 100}%`,
                top: `${m.y * 100}%`,
                "--tw-ring-color": color,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
      {legend && (
        <Legend
          series={[
            { id: "actual", label: legend.actual, values: [], tone },
            {
              id: "pace",
              label: legend.pace,
              values: [],
              tone: "muted",
              dashed: true,
            },
          ]}
        />
      )}
    </figure>
  );
}

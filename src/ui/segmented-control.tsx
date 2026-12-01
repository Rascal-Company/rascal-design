import * as React from "react";
import { cn } from "../lib/utils";

/**
 * SegmentedControl (Suunta D): yksi valinta muutamasta näkymästä tai
 * suodattimesta (Kuukausi / Vuosi, Kaikki / Somen / Blogi). Semantiikka on
 * radiogroup: nuolinäppäimet siirtävät valintaa, Home ja End hyppäävät
 * päihin, ja vain valittu vaihtoehto on Tab-järjestyksessä (tai ensimmäinen
 * käytettävä, jos valittu on estetty).
 *
 * Kun vaihtoehtoja on yli viisi tai ne eivät mahdu riville, käytä Selectiä.
 */
export interface SegmentedOption<V extends string> {
  value: V;
  label: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
  /** Pelkän ikonin vaihtoehdon nimi ruudunlukijalle. */
  "aria-label"?: string;
}

export interface SegmentedControlProps<V extends string> {
  options: readonly SegmentedOption<V>[];
  value: V;
  onChange: (value: V) => void;
  /** Ryhmän nimi ruudunlukijalle, esim. "Näkymä". */
  "aria-label": string;
  size?: "sm" | "md";
  className?: string;
}

export function SegmentedControl<V extends string>({
  options,
  value,
  onChange,
  size = "md",
  className,
  "aria-label": ariaLabel,
}: SegmentedControlProps<V>) {
  const refs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const enabled = options
    .map((o, i) => ({ o, i }))
    .filter(({ o }) => !o.disabled);
  // Tab-pysäkki on valittu käytettävä vaihtoehto. Jos valittu on estetty tai
  // arvoa ei löydy, pysäkki on ensimmäinen käytettävä, jotta ryhmään pääsee
  // aina näppäimistöllä.
  const tabStop =
    enabled.find(({ o }) => o.value === value)?.i ?? enabled[0]?.i ?? -1;

  const move = (from: number, delta: number | "first" | "last") => {
    if (!enabled.length) return;
    const pos = enabled.findIndex(({ i }) => i === from);
    const nextPos =
      delta === "first"
        ? 0
        : delta === "last"
          ? enabled.length - 1
          : (pos + delta + enabled.length) % enabled.length;
    const next = enabled[nextPos];
    if (!next) return;
    onChange(next.o.value);
    refs.current[next.i]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const keys: Record<string, number | "first" | "last"> = {
      ArrowRight: 1,
      ArrowDown: 1,
      ArrowLeft: -1,
      ArrowUp: -1,
      Home: "first",
      End: "last",
    };
    const delta = keys[e.key];
    if (delta === undefined) return;
    e.preventDefault();
    move(index, delta);
  };

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      data-slot="segmented-control"
      className={cn(
        "inline-flex gap-0.5 rounded-full border border-border bg-muted p-0.5",
        className,
      )}
    >
      {options.map((option, index) => {
        const checked = option.value === value;
        return (
          <button
            key={option.value}
            ref={(el) => {
              refs.current[index] = el;
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={option["aria-label"]}
            disabled={option.disabled}
            tabIndex={index === tabStop ? 0 : -1}
            data-slot="button"
            onClick={() => onChange(option.value)}
            onKeyDown={(e) => onKeyDown(e, index)}
            className={cn(
              "inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full border-0 px-3 font-medium",
              "transition-[color,background-color,box-shadow] duration-150 ease-standard",
              "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
              "disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
              size === "sm" ? "h-7 text-caption" : "h-8 text-body-sm",
              checked
                ? "bg-card text-foreground shadow-xs"
                : "bg-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            {option.icon}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

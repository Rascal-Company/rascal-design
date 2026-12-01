import * as React from "react";
import { Search, X } from "lucide-react";

import { cn } from "../lib/utils";

/**
 * SearchInput (RAS-1641): hakukenttä listan tai asetusten päällä.
 * Suurennuslasi vasemmalla, tyhjennys oikealla kun kentässä on tekstiä.
 * Escape tyhjentää. `onValueChange` saa pelkän arvon; `debounceMs`
 * viivästää sitä (palvelinhaku listan päällä), tyhjennys menee heti.
 *
 * Koko sovelluksen haku on CommandPalette (⌘K), ei tämä.
 */
export interface SearchInputProps
  extends Omit<React.ComponentProps<"input">, "type" | "size"> {
  onValueChange?: (value: string) => void;
  /** Viive millisekunteina ennen onValueChangea; oletus 0. */
  debounceMs?: number;
  /** Tyhjennä-painikkeen nimi ruudunlukijalle. */
  clearLabel?: string;
  size?: "sm" | "md";
}

const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  function SearchInput(
    {
      className,
      value,
      defaultValue,
      onChange,
      onValueChange,
      debounceMs = 0,
      onKeyDown,
      clearLabel = "Tyhjennä haku",
      size = "md",
      placeholder = "Hae",
      ...props
    },
    forwardedRef,
  ) {
    const innerRef = React.useRef<HTMLInputElement | null>(null);
    // Kenttä pitää oman tekstinsä, jotta kirjoitus näkyy heti myös silloin,
    // kun ohjattu `value` päivittyy vasta viiveen jälkeen.
    const [text, setText] = React.useState(String(value ?? defaultValue ?? ""));
    React.useEffect(() => {
      if (value !== undefined) setText(String(value ?? ""));
    }, [value]);
    const current = text;

    const setRefs = (el: HTMLInputElement | null) => {
      innerRef.current = el;
      if (typeof forwardedRef === "function") forwardedRef(el);
      else if (forwardedRef) forwardedRef.current = el;
    };

    const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
    React.useEffect(
      () => () => {
        if (timer.current) clearTimeout(timer.current);
      },
      [],
    );

    const update = (next: string) => {
      setText(next);
      if (!onValueChange) return;
      if (timer.current) clearTimeout(timer.current);
      if (debounceMs > 0 && next !== "") {
        timer.current = setTimeout(() => onValueChange(next), debounceMs);
      } else {
        onValueChange(next);
      }
    };

    return (
      <div
        data-slot="search-input"
        className={cn("relative w-full min-w-0", className)}
      >
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <input
          ref={setRefs}
          type="search"
          value={current}
          placeholder={placeholder}
          onChange={(e) => {
            onChange?.(e);
            update(e.target.value);
          }}
          onKeyDown={(e) => {
            onKeyDown?.(e);
            if (e.key === "Escape" && current) {
              e.preventDefault();
              update("");
            }
          }}
          className={cn(
            "w-full min-w-0 rounded-field border border-input bg-card pr-9 pl-9 text-body-sm shadow-xs outline-none transition-[color,box-shadow]",
            "placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
            "disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30",
            "[&::-webkit-search-cancel-button]:appearance-none",
            size === "sm" ? "h-8" : "h-9",
          )}
          {...props}
        />
        {current && (
          <button
            type="button"
            data-slot="button"
            aria-label={clearLabel}
            onClick={() => {
              update("");
              innerRef.current?.focus();
            }}
            className="absolute top-1/2 right-1.5 inline-flex size-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <X aria-hidden="true" className="size-3.5" />
          </button>
        )}
      </div>
    );
  },
);

export { SearchInput };

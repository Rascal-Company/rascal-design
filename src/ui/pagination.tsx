import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "../lib/utils";
import { Button } from "./button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";

/**
 * Pagination (RAS-1641): listan sivutus. Vasemmalla mitä näytetään
 * ("21–40 / 134"), oikealla Edellinen ja Seuraava sekä sivunumerot, kun
 * sivuja on muutama. Sivut ovat 1-pohjaisia.
 *
 * Tekstit ovat suomeksi; `labels` vaihtaa ne (i18n sovelluksesta).
 */
export interface PaginationLabels {
  /** Näkyvä teksti; ruudunlukijan nimi tulee tästä, jos se on merkkijono. */
  previous: React.ReactNode;
  next: React.ReactNode;
  /** "21–40 / 134" */
  range: (from: number, to: number, total: number) => React.ReactNode;
  page: (page: number) => string;
  nav: string;
  /** Rivimäärävalitsimen nimi, esim. "Rivejä sivulla". */
  pageSize: string;
}

export const DEFAULT_PAGINATION_LABELS: PaginationLabels = {
  previous: "Edellinen",
  next: "Seuraava",
  range: (from, to, total) => `${from}–${to} / ${total}`,
  page: (page) => `Sivu ${page}`,
  nav: "Sivutus",
  pageSize: "Rivejä sivulla",
};

export interface PaginationProps
  extends Omit<React.ComponentProps<"nav">, "onChange"> {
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
export function pageWindow(
  page: number,
  pageCount: number,
  max: number,
): Array<number | "gap"> {
  if (max <= 0 || pageCount <= 1) return [];
  if (pageCount <= max) {
    return Array.from({ length: pageCount }, (_, i) => i + 1);
  }
  const inner = Math.max(1, max - 2);
  let start = Math.max(2, page - Math.floor(inner / 2));
  const end = Math.min(pageCount - 1, start + inner - 1);
  start = Math.max(2, end - inner + 1);
  const out: Array<number | "gap"> = [1];
  if (start > 2) out.push("gap");
  for (let p = start; p <= end; p++) out.push(p);
  if (end < pageCount - 1) out.push("gap");
  out.push(pageCount);
  return out;
}

export function Pagination({
  page,
  pageSize,
  total,
  onPageChange,
  labels: labelsProp,
  maxPageButtons = 7,
  pageSizeOptions = [25, 50, 100],
  onPageSizeChange,
  className,
  ...props
}: PaginationProps) {
  const labels = { ...DEFAULT_PAGINATION_LABELS, ...labelsProp };
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(Math.max(1, page), pageCount);
  const from = total === 0 ? 0 : (current - 1) * pageSize + 1;
  const to = Math.min(total, current * pageSize);
  const pages = pageWindow(current, pageCount, maxPageButtons);

  return (
    <nav
      data-slot="pagination"
      aria-label={labels.nav}
      className={cn(
        "flex flex-wrap items-center justify-between gap-3",
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-3">
        <span className="numeric text-body-sm text-muted-foreground">
          {labels.range(from, to, total)}
        </span>
        {onPageSizeChange && (
          <Select
            value={String(pageSize)}
            onValueChange={(v) => onPageSizeChange(Number(v))}
          >
            <SelectTrigger
              size="sm"
              aria-label={labels.pageSize}
              className="numeric w-auto"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {pageSizeOptions.map((n) => (
                <SelectItem key={n} value={String(n)} className="numeric">
                  {n}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>
      {pageCount > 1 && (
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onPageChange(current - 1)}
            disabled={current <= 1}
            aria-label={typeof labels.previous === "string" ? labels.previous : undefined}
          >
            <ChevronLeft aria-hidden="true" />
            <span className="hidden sm:inline">{labels.previous}</span>
          </Button>
          <div className="hidden items-center gap-1 sm:flex">
            {pages.map((p, i) =>
              p === "gap" ? (
                <span
                  key={`gap-${i}`}
                  aria-hidden="true"
                  className="px-1 text-body-sm text-muted-foreground"
                >
                  …
                </span>
              ) : (
                <Button
                  key={p}
                  variant={p === current ? "outline" : "ghost"}
                  size="sm"
                  className="numeric min-w-8"
                  aria-label={labels.page(p)}
                  aria-current={p === current ? "page" : undefined}
                  onClick={() => onPageChange(p)}
                >
                  {p}
                </Button>
              ),
            )}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onPageChange(current + 1)}
            disabled={current >= pageCount}
            aria-label={typeof labels.next === "string" ? labels.next : undefined}
          >
            <span className="hidden sm:inline">{labels.next}</span>
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>
      )}
    </nav>
  );
}

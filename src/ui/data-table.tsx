"use client";

import * as React from "react";
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnOrderState,
  type OnChangeFn,
  type RowSelectionState,
  type VisibilityState,
  type SortingState,
} from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";

import { cn } from "../lib/utils";
import { Checkbox } from "./checkbox";
import { Pagination, type PaginationLabels } from "./pagination";
import { Skeleton } from "./skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./table";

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
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData, TValue> {
    headerClassName?: string;
    cellClassName?: string;
  }
}

export type { ColumnDef, ColumnOrderState, SortingState, VisibilityState };

export interface DataTableProps<TData> {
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
  emptyMessage?: React.ReactNode;
  className?: string;
}

const INTERACTIVE =
  'a, button, input, select, textarea, label, [role="button"], [role="checkbox"], [role="menuitem"], [data-no-row-click]';

/** Painettiinko rivin sisällä olevaa omaa toimintoa? */
export function isInteractiveTarget(
  target: EventTarget | null,
  row: HTMLElement,
): boolean {
  if (!(target instanceof Element)) return false;
  // React kuplittaa portaalin (valikko, popover) tapahtumat riville, vaikka
  // elementti ei ole rivin sisällä DOMissa: ne eivät ole rivin klikkauksia.
  if (!row.contains(target)) return true;
  const hit = target.closest(INTERACTIVE);
  return hit !== null && hit !== row && row.contains(hit);
}

export function DataTable<TData>({
  columns,
  data,
  getRowId,
  sorting: sortingProp,
  onSortingChange,
  page,
  pageSize,
  totalCount,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions,
  paginationLabels,
  enableSelection = false,
  selectedIds,
  onSelectionChange,
  selectAllLabel = "Valitse kaikki",
  selectRowLabel = "Valitse rivi",
  onRowClick,
  getRowClassName,
  columnOrder,
  columnVisibility,
  nowrap = false,
  stickyHeader = false,
  loading = false,
  emptyMessage = "Ei rivejä.",
  className,
}: DataTableProps<TData>) {
  const manualSorting = onSortingChange !== undefined;
  const manualPagination = onPageChange !== undefined;

  const [localSorting, setLocalSorting] = React.useState<SortingState>([]);
  const [localPage, setLocalPage] = React.useState(1);
  const sorting = sortingProp ?? localSorting;

  const rowSelection = React.useMemo<RowSelectionState>(
    () => Object.fromEntries((selectedIds ?? []).map((id) => [id, true])),
    [selectedIds],
  );

  const handleSorting: OnChangeFn<SortingState> = (updater) => {
    const next = typeof updater === "function" ? updater(sorting) : updater;
    if (manualSorting) onSortingChange(next);
    else setLocalSorting(next);
  };

  const handleSelection: OnChangeFn<RowSelectionState> = (updater) => {
    const next =
      typeof updater === "function" ? updater(rowSelection) : updater;
    onSelectionChange?.(Object.keys(next).filter((k) => next[k]));
  };

  const selectColumn: ColumnDef<TData> = {
    id: "__select",
    enableSorting: false,
    header: ({ table }) => (
      <Checkbox
        aria-label={selectAllLabel}
        checked={
          table.getIsAllPageRowsSelected()
            ? true
            : table.getIsSomePageRowsSelected()
              ? "indeterminate"
              : false
        }
        onCheckedChange={(v) => table.toggleAllPageRowsSelected(v === true)}
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        aria-label={selectRowLabel}
        checked={row.getIsSelected()}
        onCheckedChange={(v) => row.toggleSelected(v === true)}
      />
    ),
  };

  const effectivePageSize = pageSize ?? (manualPagination ? 25 : data.length);
  const clientPaginated = !manualPagination && pageSize !== undefined;

  const table = useReactTable({
    data,
    columns: enableSelection ? [selectColumn, ...columns] : columns,
    getRowId,
    state: {
      sorting,
      rowSelection,
      ...(columnOrder ? { columnOrder: enableSelection ? ["__select", ...columnOrder] : columnOrder } : {}),
      ...(columnVisibility ? { columnVisibility } : {}),
      ...(clientPaginated
        ? { pagination: { pageIndex: localPage - 1, pageSize: effectivePageSize } }
        : {}),
    },
    enableRowSelection: enableSelection,
    onSortingChange: handleSorting,
    onRowSelectionChange: handleSelection,
    manualSorting,
    manualPagination: !clientPaginated,
    getCoreRowModel: getCoreRowModel(),
    ...(manualSorting ? {} : { getSortedRowModel: getSortedRowModel() }),
    ...(clientPaginated ? { getPaginationRowModel: getPaginationRowModel() } : {}),
  });

  const rows = table.getRowModel().rows;
  const columnCount = table.getVisibleLeafColumns().length;
  const total = totalCount ?? data.length;
  const currentPage = manualPagination ? (page ?? 1) : localPage;
  const showPagination =
    (manualPagination || clientPaginated) && total > 0;

  return (
    <div data-slot="data-table" className={cn("flex flex-col gap-3", className)}>
      <Table className={cn(nowrap && "[&_td]:whitespace-nowrap")}>
        <TableHeader
          className={cn(stickyHeader && "sticky top-0 z-10 bg-card")}
        >
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id} className="hover:bg-transparent">
              {group.headers.map((header) => {
                const canSort = header.column.getCanSort();
                const dir = header.column.getIsSorted();
                const label = header.isPlaceholder
                  ? null
                  : flexRender(header.column.columnDef.header, header.getContext());
                return (
                  <TableHead
                    key={header.id}
                    aria-sort={
                      dir === "asc"
                        ? "ascending"
                        : dir === "desc"
                          ? "descending"
                          : canSort
                            ? "none"
                            : undefined
                    }
                    className={header.column.columnDef.meta?.headerClassName}
                  >
                    {canSort ? (
                      <button
                        type="button"
                        data-slot="button"
                        onClick={header.column.getToggleSortingHandler()}
                        className="-mx-1 inline-flex cursor-pointer items-center gap-1 rounded-field border-0 bg-transparent px-1 py-0.5 font-medium text-inherit outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                      >
                        {label}
                        {dir === "asc" ? (
                          <ArrowUp aria-hidden="true" className="size-3.5" />
                        ) : dir === "desc" ? (
                          <ArrowDown aria-hidden="true" className="size-3.5" />
                        ) : (
                          <ArrowUpDown
                            aria-hidden="true"
                            className="size-3.5 opacity-50"
                          />
                        )}
                      </button>
                    ) : (
                      label
                    )}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {loading ? (
            Array.from({ length: Math.min(effectivePageSize || 5, 8) }, (_, i) => (
              <TableRow key={`s${i}`} className="hover:bg-transparent">
                {Array.from({ length: columnCount }, (_, j) => (
                  <TableCell key={j}>
                    <Skeleton className="h-4 w-full max-w-40" />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : rows.length === 0 ? (
            <TableRow className="hover:bg-transparent">
              <TableCell
                colSpan={columnCount}
                className="h-24 text-center text-muted-foreground"
              >
                {emptyMessage}
              </TableCell>
            </TableRow>
          ) : (
            rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() ? "selected" : undefined}
                onClick={
                  onRowClick
                    ? (e) => {
                        if (isInteractiveTarget(e.target, e.currentTarget)) return;
                        onRowClick(row.original);
                      }
                    : undefined
                }
                className={cn(
                  onRowClick && "cursor-pointer",
                  getRowClassName?.(row.original),
                )}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    className={cell.column.columnDef.meta?.cellClassName}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
      {showPagination && (
        <Pagination
          page={currentPage}
          pageSize={effectivePageSize}
          total={total}
          labels={paginationLabels}
          pageSizeOptions={pageSizeOptions}
          onPageSizeChange={onPageSizeChange}
          onPageChange={(p) => (manualPagination ? onPageChange(p) : setLocalPage(p))}
        />
      )}
    </div>
  );
}

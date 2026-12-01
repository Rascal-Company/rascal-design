"use client";

import * as React from "react";
import { Bell, BellRing, X } from "lucide-react";

import { cn } from "../lib/utils";
import { useRascalLink } from "./link";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";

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
export interface NotificationItem {
  id: string;
  title: React.ReactNode;
  body?: React.ReactNode;
  createdAt: Date | string;
  read?: boolean;
  href?: string;
  /** Tyypin ikoni rivin alussa (lucide). */
  icon?: React.ReactNode;
}

export interface NotificationBellLabels {
  title: string;
  bell: (unread: number) => string;
  empty: string;
  markAllRead: string;
  dismiss: string;
  loading: string;
}

export const DEFAULT_NOTIFICATION_LABELS: NotificationBellLabels = {
  title: "Ilmoitukset",
  bell: (n) => (n > 0 ? `Ilmoitukset, ${n} lukematonta` : "Ilmoitukset"),
  empty: "Ei uusia ilmoituksia.",
  markAllRead: "Merkitse kaikki luetuiksi",
  dismiss: "Poista ilmoitus",
  loading: "Ladataan…",
};

export interface NotificationBellProps {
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
  error?: React.ReactNode;
  className?: string;
}

/** "juuri nyt", "5 min sitten", "3 t sitten", "2 pv sitten", sitten päivämäärä. */
export function formatRelativeTime(date: Date, now: Date = new Date()): string {
  const sec = Math.round((now.getTime() - date.getTime()) / 1000);
  if (sec < 60) return "juuri nyt";
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min} min sitten`;
  const h = Math.floor(min / 60);
  if (h < 24) return `${h} t sitten`;
  const d = Math.floor(h / 24);
  if (d < 7) return `${d} pv sitten`;
  return formatNotificationDate(date);
}

export function formatNotificationDate(date: Date): string {
  return date.toLocaleString("fi-FI", {
    day: "numeric",
    month: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function NotificationBell({
  items,
  unreadCount,
  onOpenItem,
  onDismiss,
  onMarkAllRead,
  open: openProp,
  onOpenChange,
  tone = "default",
  side = "bottom",
  align = "end",
  labels: labelsProp,
  formatDate = (d: Date) => formatRelativeTime(d),
  loading = false,
  error,
  className,
}: NotificationBellProps) {
  const labels = { ...DEFAULT_NOTIFICATION_LABELS, ...labelsProp };
  const Link = useRascalLink();
  const [localOpen, setLocalOpen] = React.useState(false);
  const open = openProp ?? localOpen;
  const setOpen = (next: boolean) => {
    if (openProp === undefined) setLocalOpen(next);
    onOpenChange?.(next);
  };
  const Icon = unreadCount > 0 ? BellRing : Bell;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          data-slot="button"
          data-notification-bell=""
          aria-label={labels.bell(unreadCount)}
          className={cn(
            "relative inline-flex size-8 cursor-pointer items-center justify-center rounded-field border-0 bg-transparent outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50",
            tone === "sidebar"
              ? "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
              : "text-muted-foreground hover:bg-muted hover:text-foreground",
            className,
          )}
        >
          <Icon aria-hidden="true" className="size-[18px]" />
          {unreadCount > 0 && (
            <span
              aria-hidden="true"
              className="numeric absolute -top-0.5 -right-0.5 min-w-4 rounded-full bg-primary px-1 text-center text-caption leading-4 font-semibold text-primary-foreground"
            >
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent side={side} align={align} className="w-80 p-0">
        <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-2">
          <span className="text-body-sm font-semibold">{labels.title}</span>
          {onMarkAllRead && unreadCount > 0 && (
            <button
              type="button"
              data-slot="button"
              onClick={onMarkAllRead}
              className="cursor-pointer rounded-sm border-0 bg-transparent px-1 text-caption font-medium text-primary-strong outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              {labels.markAllRead}
            </button>
          )}
        </div>
        {error ? (
          <p role="alert" className="px-3 py-8 text-center text-body-sm text-destructive-strong">
            {error}
          </p>
        ) : loading && items.length === 0 ? (
          <p aria-busy="true" className="px-3 py-8 text-center text-body-sm text-muted-foreground">
            {labels.loading}
          </p>
        ) : items.length === 0 ? (
          <p className="px-3 py-8 text-center text-body-sm text-muted-foreground">
            {labels.empty}
          </p>
        ) : (
          <ul className="max-h-80 overflow-y-auto py-1">
            {items.map((item) => {
              const date =
                item.createdAt instanceof Date ? item.createdAt : new Date(item.createdAt);
              const select = () => {
                onOpenItem?.(item);
                setOpen(false);
              };
              const title = (
                <span className="text-body-sm font-medium text-foreground">{item.title}</span>
              );
              return (
                <li
                  key={item.id}
                  data-read={item.read ? "true" : "false"}
                  className={cn(
                    "group/notification relative flex gap-2 px-3 py-2",
                    !item.read && "bg-muted/50",
                  )}
                >
                  <span aria-hidden="true" className="flex w-4 shrink-0 justify-center pt-0.5">
                    {item.icon ? (
                      <span
                        className={cn(
                          "[&_svg]:size-4",
                          item.read ? "text-muted-foreground" : "text-primary-strong",
                        )}
                      >
                        {item.icon}
                      </span>
                    ) : (
                      !item.read && <span className="mt-1 size-2 rounded-full bg-primary" />
                    )}
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    {item.href ? (
                      <Link
                        href={item.href}
                        onClick={select}
                        className="no-underline outline-none after:absolute after:inset-0 focus-visible:underline"
                      >
                        {title}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        data-slot="button"
                        onClick={select}
                        className="cursor-pointer border-0 bg-transparent p-0 text-left outline-none after:absolute after:inset-0 focus-visible:underline"
                      >
                        {title}
                      </button>
                    )}
                    {item.body && (
                      <span className="text-body-sm text-muted-foreground">{item.body}</span>
                    )}
                    <time
                      dateTime={date.toISOString()}
                      className="numeric text-caption text-muted-foreground"
                    >
                      {formatDate(date)}
                    </time>
                  </div>
                  {onDismiss && (
                    <button
                      type="button"
                      data-slot="button"
                      aria-label={labels.dismiss}
                      onClick={() => onDismiss(item)}
                      className="relative z-10 inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-muted-foreground opacity-60 outline-none hover:bg-muted hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring/50"
                    >
                      <X aria-hidden="true" className="size-3.5" />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </PopoverContent>
    </Popover>
  );
}

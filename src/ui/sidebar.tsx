"use client";

import * as React from "react";
import { ChevronDown, PanelLeftClose, PanelLeftOpen } from "lucide-react";

import { cn } from "../lib/utils";
import { useRascalLink } from "./link";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./tooltip";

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

export const SIDEBAR_WIDTH_COLLAPSED = 70;
export const SIDEBAR_WIDTH_EXPANDED = 240;

/** Onko `href` aktiivinen polulla? "/" vain tarkalla osumalla, muut etuliitteellä. */
export function isActivePath(
  pathname: string,
  href: string,
  options: { exact?: boolean; matchPaths?: readonly string[] } = {},
): boolean {
  const clean = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);
  const path = clean(pathname.split(/[?#]/)[0] ?? "");
  const candidates = [href, ...(options.matchPaths ?? [])].map(
    (h) => clean(h.split(/[?#]/)[0] ?? ""),
  );
  return candidates.some((c) =>
    c === "/" || options.exact
      ? path === c
      : path === c || path.startsWith(`${c}/`),
  );
}

/**
 * Paras osuma useasta rivistä: tarkka osuma voittaa, muuten pisin
 * etuliite. Palauttaa voittajan hrefin tai null.
 */
export function bestActiveHref(
  pathname: string,
  hrefs: readonly string[],
): string | null {
  let best: string | null = null;
  let bestScore = -1;
  const path = pathname.split(/[?#]/)[0] ?? "";
  for (const href of hrefs) {
    const base = href.split(/[?#]/)[0] ?? "";
    if (!isActivePath(path, base)) continue;
    const score = base === path ? 10_000 : base.length;
    if (score > bestScore) {
      best = href;
      bestScore = score;
    }
  }
  return best;
}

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

const SidebarContext = React.createContext<SidebarContextValue | null>(null);

export function useSidebar(): SidebarContextValue {
  const ctx = React.useContext(SidebarContext);
  if (!ctx) throw new Error("useSidebar: SidebarProvider puuttuu");
  return ctx;
}

export interface SidebarProviderProps {
  children: React.ReactNode;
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

function readStored(key: string | undefined, fallback: boolean): boolean {
  if (!key || typeof window === "undefined") return fallback;
  try {
    const v = window.localStorage.getItem(key);
    return v === null ? fallback : v === "true";
  } catch {
    return fallback;
  }
}

export function SidebarProvider({
  children,
  expand = "toggle",
  defaultCollapsed = expand === "hover",
  storageKey,
  visible = true,
  cssVar = true,
}: SidebarProviderProps) {
  // Ensimmäinen renderöinti käyttää aina oletusta, jotta palvelimen ja
  // selaimen HTML täsmäävät (Next.js-hydraatio). Tallennettu valinta
  // luetaan vasta mountin jälkeen.
  const [pinnedCollapsed, setPinned] = React.useState(
    expand === "hover" ? true : defaultCollapsed,
  );
  React.useEffect(() => {
    if (expand === "hover" || !storageKey) return;
    setPinned(readStored(storageKey, defaultCollapsed));
  }, [expand, storageKey, defaultCollapsed]);
  const [hovered, setHovered] = React.useState(false);
  const [held, holdOpen] = React.useState(false);

  const collapsed =
    held ? false : expand === "hover" ? !hovered : pinnedCollapsed;

  const setPinnedCollapsed = React.useCallback(
    (next: boolean) => {
      setPinned(next);
      if (storageKey) {
        try {
          window.localStorage.setItem(storageKey, String(next));
        } catch {
          /* yksityinen selaus: valinta ei säily */
        }
      }
    },
    [storageKey],
  );

  // Sisältö väistää palkkia --sidebar-widthin verran. Hover-tilassa palkki
  // leviää sisällön päälle, joten varattu leveys pysyy kapeana.
  React.useEffect(() => {
    if (!cssVar) return;
    const reserved = !visible
      ? 0
      : expand === "hover" || collapsed
        ? SIDEBAR_WIDTH_COLLAPSED
        : SIDEBAR_WIDTH_EXPANDED;
    document.documentElement.style.setProperty("--sidebar-width", `${reserved}px`);
  }, [collapsed, expand, visible, cssVar]);

  const value = React.useMemo<SidebarContextValue>(
    () => ({
      collapsed,
      pinnedCollapsed,
      setPinnedCollapsed,
      toggle: () => setPinnedCollapsed(!pinnedCollapsed),
      expand,
      setHovered,
      holdOpen,
    }),
    [collapsed, pinnedCollapsed, setPinnedCollapsed, expand],
  );

  return (
    <SidebarContext.Provider value={value}>
      <TooltipProvider delayDuration={150}>{children}</TooltipProvider>
    </SidebarContext.Provider>
  );
}

export interface SidebarProps extends React.ComponentProps<"aside"> {
  "aria-label": string;
}

export function Sidebar({ className, children, ...props }: SidebarProps) {
  const { collapsed, expand, setHovered } = useSidebar();
  return (
    <aside
      data-slot="sidebar"
      data-collapsed={collapsed ? "true" : "false"}
      onMouseEnter={expand === "hover" ? () => setHovered(true) : undefined}
      onMouseLeave={expand === "hover" ? () => setHovered(false) : undefined}
      className={cn(
        "group/sidebar fixed inset-y-0 left-0 z-40 hidden flex-col overflow-hidden border-r border-sidebar-border bg-sidebar text-sidebar-foreground md:flex",
        "transition-[width] duration-200 ease-standard",
        collapsed ? "w-[70px]" : "w-[240px]",
        expand === "hover" && !collapsed && "shadow-overlay",
        className,
      )}
      {...props}
    >
      {children}
    </aside>
  );
}

export function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-header"
      className={cn("flex shrink-0 flex-col gap-2 p-3", className)}
      {...props}
    />
  );
}

// Valikko vierii, mutta ilman näkyvää palkkia, kuten Rascal AI:n navigaatio (RAS-1733). Selain
// piirtää palkin sivun vaalean värimaailman mukaan, joten tumman palkin päällä se näytti vieraalta.
export function SidebarContent({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="sidebar-content"
      className={cn(
        "flex min-h-0 flex-1 flex-col gap-1 overflow-x-hidden overflow-y-auto px-3 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className,
      )}
      {...props}
    />
  );
}

export function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-footer"
      className={cn(
        "flex shrink-0 flex-col gap-1 border-t border-sidebar-border p-3",
        className,
      )}
      {...props}
    />
  );
}

export interface SidebarSectionProps
  extends Omit<React.ComponentProps<"div">, "title"> {
  title?: React.ReactNode;
  /** Voiko osion avata ja sulkea otsikosta. */
  collapsible?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function SidebarSection({
  title,
  collapsible = false,
  open: openProp,
  defaultOpen = true,
  onOpenChange,
  className,
  children,
  ...props
}: SidebarSectionProps) {
  const { collapsed } = useSidebar();
  const [localOpen, setLocalOpen] = React.useState(defaultOpen);
  const open = openProp ?? localOpen;
  const id = React.useId();
  const setOpen = (next: boolean) => {
    if (openProp === undefined) setLocalOpen(next);
    onOpenChange?.(next);
  };
  // Kapeassa tilassa otsikot ovat erotinviivoja ja rivit näkyvät aina.
  const showItems = collapsed || !collapsible || open;

  return (
    <div
      data-slot="sidebar-section"
      role="group"
      aria-label={typeof title === "string" ? title : undefined}
      className={cn("flex flex-col gap-0.5", className)}
      {...props}
    >
      {title &&
        (collapsed ? (
          <div aria-hidden="true" className="mx-2 my-2 h-px bg-sidebar-border" />
        ) : collapsible ? (
          <button
            type="button"
            data-slot="button"
            aria-expanded={open}
            aria-controls={id}
            onClick={() => setOpen(!open)}
            className="mt-3 mb-1 flex w-full cursor-pointer items-center justify-between rounded-sm border-0 bg-transparent px-2 py-1 text-caption font-medium tracking-wider text-sidebar-foreground/50 uppercase outline-none hover:text-sidebar-foreground/80 focus-visible:ring-2 focus-visible:ring-sidebar-ring"
          >
            {title}
            <ChevronDown
              aria-hidden="true"
              className={cn(
                "size-3.5 transition-transform duration-200",
                !open && "-rotate-90",
              )}
            />
          </button>
        ) : (
          <div className="mt-3 mb-1 px-2 py-1 text-caption font-medium tracking-wider text-sidebar-foreground/50 uppercase">
            {title}
          </div>
        ))}
      <div id={id} hidden={!showItems} className="flex flex-col gap-0.5">
        {children}
      </div>
    </div>
  );
}

export interface SidebarItemProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  /** Ilman hrefiä rivi on painike (onClick). */
  href?: string;
  icon: React.ReactNode;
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

const itemClass = (active: boolean | undefined) =>
  cn(
    "relative flex h-9 w-full cursor-pointer items-center gap-3 rounded-field border-0 bg-transparent px-2.5 text-body-sm font-medium no-underline outline-none",
    "transition-colors duration-150 ease-standard",
    "focus-visible:ring-2 focus-visible:ring-sidebar-ring",
    "[&>svg]:size-[18px] [&>svg]:shrink-0",
    active
      ? "bg-sidebar-accent text-sidebar-accent-foreground before:absolute before:inset-y-2 before:left-0 before:w-0.5 before:rounded-full before:bg-sidebar-primary"
      : "text-sidebar-foreground/75 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
  );

export const SidebarItem = React.forwardRef<HTMLElement, SidebarItemProps>(
  function SidebarItem(
    { href, icon, label, active, badge, tag, external, tourId, className, onClick, ...props },
    ref,
  ) {
    const { collapsed } = useSidebar();
    const Link = useRascalLink();
    const hasBadge = badge !== undefined && badge > 0;

    const content = (
      <>
        {icon}
        <span className={cn("min-w-0 flex-1 truncate text-left", collapsed && "sr-only")}>
          {label}
        </span>
        {!collapsed && tag && (
          <span className="rounded-sm border border-sidebar-border px-1 py-0.5 text-caption leading-none font-semibold tracking-wide text-sidebar-foreground/70 uppercase">
            {tag}
          </span>
        )}
        {hasBadge &&
          (collapsed ? (
            <span
              aria-hidden="true"
              className="absolute top-1.5 right-1.5 size-2 rounded-full bg-sidebar-primary"
            />
          ) : (
            <span className="numeric rounded-full bg-sidebar-primary px-1.5 py-0.5 text-caption leading-none font-semibold text-sidebar-primary-foreground">
              {badge > 99 ? "99+" : badge}
            </span>
          ))}
        {hasBadge && collapsed && <span className="sr-only">{`(${badge})`}</span>}
      </>
    );

    const shared = {
      "data-slot": "sidebar-item",
      "data-tour-id": tourId,
      "aria-current": active ? ("page" as const) : undefined,
      className: cn(itemClass(active), className),
    };

    const element = !href ? (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type="button"
        data-tour-id={tourId}
        aria-current={shared["aria-current"]}
        onClick={onClick as unknown as React.MouseEventHandler<HTMLButtonElement>}
        {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
        data-slot="button"
        className={shared.className}
      >
        {content}
      </button>
    ) : external ? (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        {...shared}
        {...props}
      >
        {content}
      </a>
    ) : (
      <Link
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        onClick={onClick}
        {...shared}
        {...props}
      >
        {content}
      </Link>
    );

    if (!collapsed) return element;
    return (
      <Tooltip>
        <TooltipTrigger asChild>{element}</TooltipTrigger>
        <TooltipContent side="right">{label}</TooltipContent>
      </Tooltip>
    );
  },
);

export function SidebarCollapseButton({
  expandLabel = "Laajenna sivupalkki",
  collapseLabel = "Pienennä sivupalkki",
  className,
}: {
  expandLabel?: string;
  collapseLabel?: string;
  className?: string;
}) {
  const { collapsed, toggle, expand } = useSidebar();
  if (expand === "hover") return null;
  const label = collapsed ? expandLabel : collapseLabel;
  return (
    <button
      type="button"
      data-slot="button"
      aria-label={label}
      aria-expanded={!collapsed}
      onClick={toggle}
      className={cn(
        "inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-field border-0 bg-transparent text-sidebar-foreground/60 outline-none transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring",
        className,
      )}
    >
      {collapsed ? (
        <PanelLeftOpen aria-hidden="true" className="size-4" />
      ) : (
        <PanelLeftClose aria-hidden="true" className="size-4" />
      )}
    </button>
  );
}

/** Organisaation tunnus palkin yläosaan: logo tai alkukirjain, nimi ja lisärivi. */
export function SidebarBrand({
  name,
  logoUrl,
  subtitle,
  className,
}: {
  name: string;
  logoUrl?: string | null;
  subtitle?: string;
  className?: string;
}) {
  const { collapsed } = useSidebar();
  return (
    <div
      data-slot="sidebar-brand"
      className={cn("flex min-w-0 items-center gap-2.5", className)}
    >
      <span className="flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-field bg-sidebar-accent text-body-sm font-semibold text-sidebar-accent-foreground">
        {logoUrl ? (
          <img src={logoUrl} alt="" className="size-full object-contain" />
        ) : (
          name.trim().charAt(0).toUpperCase()
        )}
      </span>
      {!collapsed && (
        <span className="flex min-w-0 flex-col">
          <span className="truncate text-body-sm font-semibold text-sidebar-accent-foreground">
            {name}
          </span>
          {subtitle && (
            <span className="truncate text-caption text-sidebar-foreground/60">
              {subtitle}
            </span>
          )}
        </span>
      )}
    </div>
  );
}

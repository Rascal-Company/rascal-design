"use client";

import * as React from "react";
import { Tabs as TabsPrimitive } from "radix-ui";

import { cn } from "../lib/utils";
import { useRascalLink } from "./link";

/**
 * Tabs (RAS-1641): yksi välilehtien ulkoasu kaikille sovelluksille.
 *
 * Kaksi käyttötapaa, sama ulkoasu:
 * - `Tabs` + `TabsList` + `TabsTrigger` + `TabsContent`: välilehdet saman
 *   sivun sisällä (Radix, nuolinäppäimet, aria-tabs).
 * - `NavTabs`: välilehdet, jotka ovat reittejä (/posts/kalenteri,
 *   /posts/vuosi). Linkki tulee RascalLinkProviderista.
 *
 * Ulkoasu (Suunta D): pilleririvi muted-pohjalla. Aktiivinen välilehti on
 * kortin värinen pilleri, muut harmaita. Laskuri (count) on pieni luku
 * otsikon perässä. Kun pitää valita näkymä tai suodatin samasta datasta
 * (Kuukausi / Vuosi), käytä SegmentedControlia, ei välilehtiä.
 */

const listClass =
  "inline-flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full border border-border bg-muted p-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

const triggerClass = cn(
  "inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border-0 bg-transparent px-3 text-body-sm font-medium text-muted-foreground",
  "transition-[color,background-color,box-shadow] duration-150 ease-standard hover:text-foreground",
  "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
  "disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
);

const activeClass = "bg-card text-foreground shadow-xs";

export type TabCountTone = "muted" | "primary";

function TabCount({ count, tone = "muted" }: { count: number; tone?: TabCountTone }) {
  return (
    <span
      data-slot="tab-count"
      data-tone={tone}
      className={cn(
        "numeric rounded-full px-1.5 text-caption",
        tone === "primary"
          ? "bg-primary font-semibold text-primary-foreground"
          : "bg-background text-muted-foreground",
      )}
    >
      {count}
    </span>
  );
}

function Tabs({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn("flex flex-col gap-4", className)}
      {...props}
    />
  );
}

const TabsList = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.List>,
  React.ComponentProps<typeof TabsPrimitive.List>
>(function TabsList({ className, ...props }, ref) {
  return (
    <TabsPrimitive.List
      ref={ref}
      data-slot="tabs-list"
      className={cn(listClass, className)}
      {...props}
    />
  );
});

export interface TabsTriggerProps
  extends React.ComponentProps<typeof TabsPrimitive.Trigger> {
  /** Pieni luku otsikon perässä, esim. odottavien määrä. */
  count?: number;
  /** "primary" kun luku vaatii toimia (odottaa hyväksyntää). */
  countTone?: TabCountTone;
}

const TabsTrigger = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.Trigger>,
  TabsTriggerProps
>(function TabsTrigger({ className, count, countTone, children, ...props }, ref) {
  return (
    <TabsPrimitive.Trigger
      ref={ref}
      data-slot="tabs-trigger"
      className={cn(
        triggerClass,
        "data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-xs",
        className,
      )}
      {...props}
    >
      {children}
      {count !== undefined && <TabCount count={count} tone={countTone} />}
    </TabsPrimitive.Trigger>
  );
});

const TabsContent = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.Content>,
  React.ComponentProps<typeof TabsPrimitive.Content>
>(function TabsContent({ className, ...props }, ref) {
  return (
    <TabsPrimitive.Content
      ref={ref}
      data-slot="tabs-content"
      className={cn("outline-none", className)}
      {...props}
    />
  );
});

export interface NavTabItem {
  href: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  count?: number;
  countTone?: TabCountTone;
  /** Aktiivisuus tulee sovelluksen reitittimeltä. */
  active?: boolean;
}

export interface NavTabsProps extends React.ComponentProps<"nav"> {
  items: readonly NavTabItem[];
  /** Navigaation nimi ruudunlukijalle, esim. "Julkaisut". */
  "aria-label": string;
}

function NavTabs({ items, className, ...props }: NavTabsProps) {
  const Link = useRascalLink();
  return (
    <nav data-slot="nav-tabs" className={cn(listClass, className)} {...props}>
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={item.active ? "page" : undefined}
          className={cn(
            triggerClass,
            "no-underline",
            item.active && activeClass,
          )}
        >
          {item.icon}
          {item.label}
          {item.count !== undefined && <TabCount count={item.count} tone={item.countTone} />}
        </Link>
      ))}
    </nav>
  );
}

export { NavTabs, Tabs, TabsContent, TabsList, TabsTrigger };

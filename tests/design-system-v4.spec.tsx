import * as React from "react";
import { describe, expect, test, vi } from "vitest";
import { act, fireEvent, render, screen, within } from "@testing-library/react";

import { pageWindow, Pagination } from "../src/ui/pagination";
import { SearchInput } from "../src/ui/search-input";
import { NavTabs, Tabs, TabsContent, TabsList, TabsTrigger } from "../src/ui/tabs";
import { DataTable, isInteractiveTarget, type ColumnDef } from "../src/ui/data-table";
import { Sheet, SheetContent, SheetTitle } from "../src/ui/sheet";
import {
  bestActiveHref,
  isActivePath,
  Sidebar,
  SidebarCollapseButton,
  SidebarContent,
  SidebarItem,
  SidebarProvider,
  SidebarSection,
  useSidebar,
} from "../src/ui/sidebar";
import { AccountMenu } from "../src/ui/account-menu";
import { formatRelativeTime, NotificationBell } from "../src/ui/notification-bell";
import { Markdown } from "../src/ui/markdown";
import {
  CommandPalette,
  openCommandPalette,
  useCommandPaletteShortcut,
} from "../src/ui/command";

const toastFns = vi.hoisted(() => ({
  success: vi.fn(),
  error: vi.fn(),
  info: vi.fn(),
  warning: vi.fn(),
}));
vi.mock("sonner", () => ({
  toast: Object.assign(vi.fn(), toastFns),
  Toaster: () => null,
}));

// Radix Popover/Dropdown käyttävät ResizeObserveria ja pointer-tapahtumia.
class RO {
  observe() {}
  unobserve() {}
  disconnect() {}
}
(globalThis as any).ResizeObserver ??= RO;
Element.prototype.scrollIntoView ??= () => {};
Element.prototype.hasPointerCapture ??= () => false;
Element.prototype.releasePointerCapture ??= () => {};

describe("pageWindow", () => {
  test("vähän sivuja: kaikki numerot", () => {
    expect(pageWindow(2, 4, 7)).toEqual([1, 2, 3, 4]);
  });
  test("paljon sivuja: päät ja aukot", () => {
    expect(pageWindow(10, 20, 7)).toEqual([1, "gap", 8, 9, 10, 11, 12, "gap", 20]);
    expect(pageWindow(1, 20, 7)).toEqual([1, 2, 3, 4, 5, 6, "gap", 20]);
    expect(pageWindow(20, 20, 7)).toEqual([1, "gap", 15, 16, 17, 18, 19, 20]);
  });
  test("yksi sivu tai numerot pois: tyhjä", () => {
    expect(pageWindow(1, 1, 7)).toEqual([]);
    expect(pageWindow(3, 9, 0)).toEqual([]);
  });
});

describe("Pagination", () => {
  test("näyttää välin ja siirtää sivua", () => {
    const onPageChange = vi.fn();
    render(<Pagination page={2} pageSize={20} total={134} onPageChange={onPageChange} />);
    expect(screen.getByText("21–40 / 134")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Seuraava" }));
    expect(onPageChange).toHaveBeenCalledWith(3);
    expect(screen.getByRole("button", { name: "Sivu 2" })).toHaveAttribute("aria-current", "page");
  });
  test("ensimmäisellä sivulla Edellinen on estetty, yhdellä sivulla ei painikkeita", () => {
    const { rerender } = render(
      <Pagination page={1} pageSize={20} total={50} onPageChange={() => {}} />,
    );
    expect(screen.getByRole("button", { name: "Edellinen" })).toBeDisabled();
    rerender(<Pagination page={1} pageSize={20} total={5} onPageChange={() => {}} />);
    expect(screen.queryByRole("button", { name: "Seuraava" })).toBeNull();
    expect(screen.getByText("1–5 / 5")).toBeInTheDocument();
  });
});

describe("SearchInput", () => {
  test("Escape ja tyhjennysnappi tyhjentävät", () => {
    const onValueChange = vi.fn();
    render(<SearchInput aria-label="Hae" onValueChange={onValueChange} />);
    const input = screen.getByRole("searchbox", { name: "Hae" });
    fireEvent.change(input, { target: { value: "acme" } });
    expect(onValueChange).toHaveBeenLastCalledWith("acme");
    fireEvent.click(screen.getByRole("button", { name: "Tyhjennä haku" }));
    expect(input).toHaveValue("");
    fireEvent.change(input, { target: { value: "x" } });
    fireEvent.keyDown(input, { key: "Escape" });
    expect(input).toHaveValue("");
    expect(onValueChange).toHaveBeenLastCalledWith("");
  });
  test("viive: kirjoitus näkyy heti, kutsu vasta viiveen jälkeen", () => {
    vi.useFakeTimers();
    const onValueChange = vi.fn();
    render(
      <SearchInput aria-label="Hae" value="" debounceMs={300} onValueChange={onValueChange} />,
    );
    const input = screen.getByRole("searchbox");
    fireEvent.change(input, { target: { value: "ac" } });
    expect(input).toHaveValue("ac");
    expect(onValueChange).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(300));
    expect(onValueChange).toHaveBeenCalledWith("ac");
    vi.useRealTimers();
  });
});

describe("Tabs", () => {
  test("välilehti vaihtaa sisällön ja laskuri näkyy", () => {
    render(
      <Tabs defaultValue="a">
        <TabsList aria-label="Näkymä">
          <TabsTrigger value="a">Kaikki</TabsTrigger>
          <TabsTrigger value="b" count={3}>
            Odottaa
          </TabsTrigger>
        </TabsList>
        <TabsContent value="a">sisältö A</TabsContent>
        <TabsContent value="b">sisältö B</TabsContent>
      </Tabs>,
    );
    const b = screen.getByRole("tab", { name: /Odottaa/ });
    expect(b).toHaveTextContent("3");
    fireEvent.mouseDown(b, { button: 0 });
    expect(b).toHaveAttribute("data-state", "active");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("sisältö B");
  });
  test("NavTabs merkitsee aktiivisen reitin", () => {
    render(
      <NavTabs
        aria-label="Julkaisut"
        items={[
          { href: "/posts", label: "Lista" },
          { href: "/posts/kalenteri", label: "Kalenteri", active: true },
        ]}
      />,
    );
    expect(screen.getByRole("link", { name: "Kalenteri" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Lista" })).not.toHaveAttribute("aria-current");
  });
});

type Row = { id: string; name: string; value: number };
const rows: Row[] = [
  { id: "1", name: "Beta", value: 2 },
  { id: "2", name: "Alfa", value: 3 },
  { id: "3", name: "Gamma", value: 1 },
];
const columns: ColumnDef<Row>[] = [
  { accessorKey: "name", header: "Nimi" },
  { accessorKey: "value", header: "Arvo", meta: { cellClassName: "numeric" } },
  {
    id: "act",
    header: "",
    enableSorting: false,
    cell: () => <button type="button">Toiminto</button>,
  },
];

describe("DataTable", () => {
  const names = () =>
    screen
      .getAllByRole("row")
      .slice(1)
      .map((r) => within(r).getAllByRole("cell")[0]!.textContent);

  test("selaintila lajittelee otsikosta", () => {
    render(<DataTable columns={columns} data={rows} getRowId={(r) => r.id} />);
    expect(names()).toEqual(["Beta", "Alfa", "Gamma"]);
    fireEvent.click(screen.getByRole("button", { name: /Nimi/ }));
    expect(names()).toEqual(["Alfa", "Beta", "Gamma"]);
    expect(screen.getByRole("columnheader", { name: /Nimi/ })).toHaveAttribute(
      "aria-sort",
      "ascending",
    );
  });

  test("palvelintila: lajittelu menee kutsujalle, data ei järjesty", () => {
    const onSortingChange = vi.fn();
    render(
      <DataTable columns={columns} data={rows} sorting={[]} onSortingChange={onSortingChange} />,
    );
    fireEvent.click(screen.getByRole("button", { name: /Arvo/ }));
    expect(onSortingChange).toHaveBeenCalled();
    expect(names()).toEqual(["Beta", "Alfa", "Gamma"]);
  });

  test("rivin klikkaus ohittaa rivin omat painikkeet", () => {
    const onRowClick = vi.fn();
    render(<DataTable columns={columns} data={rows} onRowClick={onRowClick} />);
    fireEvent.click(screen.getAllByRole("button", { name: "Toiminto" })[0]!);
    expect(onRowClick).not.toHaveBeenCalled();
    fireEvent.click(screen.getByText("Alfa"));
    expect(onRowClick).toHaveBeenCalledWith(rows[1]);
  });

  test("valinta palauttaa rivien tunnisteet", () => {
    const onSelectionChange = vi.fn();
    render(
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(r) => r.id}
        enableSelection
        selectedIds={[]}
        onSelectionChange={onSelectionChange}
      />,
    );
    fireEvent.click(screen.getByRole("checkbox", { name: "Valitse kaikki" }));
    expect(onSelectionChange).toHaveBeenCalledWith(["1", "2", "3"]);
  });

  test("tyhjä lista näyttää viestin, selainsivutus pilkkoo", () => {
    const { rerender } = render(<DataTable columns={columns} data={[]} emptyMessage="Ei liidejä." />);
    expect(screen.getByText("Ei liidejä.")).toBeInTheDocument();
    rerender(<DataTable columns={columns} data={rows} pageSize={2} />);
    expect(names()).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: "Seuraava" }));
    expect(names()).toEqual(["Gamma"]);
  });

  test("isInteractiveTarget", () => {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    const a = document.createElement("a");
    td.append(a);
    tr.append(td);
    expect(isInteractiveTarget(a, tr)).toBe(true);
    expect(isInteractiveTarget(td, tr)).toBe(false);
  });
});

describe("Sheet", () => {
  test("alapaneeli on dialogi, jossa on kahva ja sulkunappi", () => {
    render(
      <Sheet open onOpenChange={() => {}}>
        <SheetContent side="bottom" aria-describedby={undefined}>
          <SheetTitle>Lisää</SheetTitle>
        </SheetContent>
      </Sheet>,
    );
    const dialog = screen.getByRole("dialog", { name: "Lisää" });
    expect(dialog).toHaveAttribute("data-side", "bottom");
    expect(screen.getByRole("button", { name: "Sulje" })).toBeInTheDocument();
  });
});

describe("sivupalkin aktiivisuus", () => {
  test("isActivePath: / tarkka, muut etuliite, matchPaths", () => {
    expect(isActivePath("/", "/")).toBe(true);
    expect(isActivePath("/posts", "/")).toBe(false);
    expect(isActivePath("/posts/kalenteri", "/posts")).toBe(true);
    expect(isActivePath("/postsx", "/posts")).toBe(false);
    expect(isActivePath("/blog/1", "/content", { matchPaths: ["/blog"] })).toBe(true);
    expect(isActivePath("/posts/1", "/posts", { exact: true })).toBe(false);
    expect(isActivePath("/posts/?tab=a", "/posts")).toBe(true);
  });
  test("bestActiveHref valitsee pisimmän osuman", () => {
    expect(bestActiveHref("/settings/brand", ["/", "/settings", "/settings/brand"])).toBe(
      "/settings/brand",
    );
    expect(bestActiveHref("/settings/x", ["/", "/settings"])).toBe("/settings");
    expect(bestActiveHref("/nope", ["/posts"])).toBeNull();
  });
});

describe("Sidebar", () => {
  const renderSidebar = (props: { defaultCollapsed?: boolean; storageKey?: string } = {}) =>
    render(
      <SidebarProvider {...props}>
        <Sidebar aria-label="Päävalikko">
          <SidebarSection title="Markkinointi" collapsible>
            <SidebarItem href="/posts" icon={<svg />} label="Julkaisut" active badge={120} />
            <SidebarItem href="/blog" icon={<svg />} label="Blogi" tag="Beta" />
          </SidebarSection>
          <SidebarCollapseButton />
        </Sidebar>
      </SidebarProvider>,
    );

  test("leveä tila: aktiivinen rivi, laskuri ja merkki", () => {
    renderSidebar({ defaultCollapsed: false });
    expect(screen.getByRole("link", { name: /Julkaisut/ })).toHaveAttribute("aria-current", "page");
    expect(screen.getByText("99+")).toBeInTheDocument();
    expect(screen.getByText("Beta")).toBeInTheDocument();
    expect(document.documentElement.style.getPropertyValue("--sidebar-width")).toBe("240px");
  });

  test("osion otsikko piilottaa rivit", () => {
    renderSidebar({ defaultCollapsed: false });
    fireEvent.click(screen.getByRole("button", { name: /Markkinointi/ }));
    expect(screen.queryByRole("link", { name: /Julkaisut/ })).toBeNull();
  });

  test("pienennys muistetaan ja kapeassa tilassa nimi jää ruudunlukijalle", () => {
    window.localStorage.removeItem("k");
    renderSidebar({ defaultCollapsed: false, storageKey: "k" });
    fireEvent.click(screen.getByRole("button", { name: "Pienennä sivupalkki" }));
    expect(window.localStorage.getItem("k")).toBe("true");
    expect(document.documentElement.style.getPropertyValue("--sidebar-width")).toBe("70px");
    expect(screen.getByRole("link", { name: /Julkaisut/ })).toBeInTheDocument();
    expect(screen.queryByText("Beta")).toBeNull();
  });

  // RAS-1733: tumman palkin päällä selaimen palkki piirtyi vaaleana, koska sivun värimaailma
  // on vaalea. Valikko vierii silti hiirellä ja kosketuksella, kuten Rascal AI:n omassa.
  test("valikko vierii ilman näkyvää vierityspalkkia", () => {
    render(
      <SidebarProvider defaultCollapsed={false}>
        <Sidebar aria-label="Päävalikko">
          <SidebarContent aria-label="Valikko" />
        </Sidebar>
      </SidebarProvider>,
    );
    const content = screen.getByRole("navigation", { name: "Valikko" });
    expect(content).toHaveClass("overflow-y-auto", "[scrollbar-width:none]", "[&::-webkit-scrollbar]:hidden");
    expect(content).not.toHaveClass("[scrollbar-width:thin]");
  });
});

describe("AccountMenu", () => {
  const open = () => {
    const trigger = screen.getByRole("button", { name: "Maija" });
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "Enter" });
  };

  test("järjestys ja nykyinen tuote", () => {
    const onSignOut = vi.fn();
    render(
      <AccountMenu
        user={{ name: "Maija", email: "maija@example.com" }}
        company={{ name: "Acme Oy" }}
        products={[
          { slug: "rascal-ai", name: "Rascal AI", href: "https://app.rascalai.fi" },
          { slug: "rascal-crm", name: "Rascal CRM", href: "https://crm.rascalai.fi" },
        ]}
        currentProduct="rascal-ai"
        brands={[{ id: "b1", name: "Acme" }]}
        onSignOut={onSignOut}
      />,
    );
    open();
    const menu = screen.getByRole("menu");
    expect(within(menu).getByText("Acme Oy")).toBeInTheDocument();
    expect(within(menu).queryByText("Vaihda brändiä")).toBeNull();
    expect(within(menu).getByRole("menuitem", { name: /Rascal AI/ })).toHaveAttribute(
      "aria-current",
      "page",
    );
    fireEvent.click(within(menu).getByRole("menuitem", { name: "Kirjaudu ulos" }));
    expect(onSignOut).toHaveBeenCalled();
  });

  test("brändin vaihto ja virhe", () => {
    const onSwitchBrand = vi.fn();
    render(
      <AccountMenu
        user={{ name: "Maija" }}
        brands={[
          { id: "b1", name: "Acme", tag: "Päätili" },
          { id: "b2", name: "Toinen" },
        ]}
        currentBrandId="b1"
        onSwitchBrand={onSwitchBrand}
        brandError="Vaihto epäonnistui."
      />,
    );
    open();
    fireEvent.click(screen.getByRole("menuitem", { name: /Toinen/ }));
    expect(onSwitchBrand).toHaveBeenCalledWith("b2");
    expect(screen.getByRole("alert")).toHaveTextContent("Vaihto epäonnistui.");
  });
});

describe("NotificationBell", () => {
  test("laskuri, lista ja rivin avaus", () => {
    const onOpenItem = vi.fn();
    const onDismiss = vi.fn();
    render(
      <NotificationBell
        unreadCount={120}
        items={[
          { id: "1", title: "Uusi liidi", body: "Acme Oy", createdAt: "2026-12-01T10:00:00Z" },
          { id: "2", title: "Luettu", createdAt: new Date(), read: true },
        ]}
        onOpenItem={onOpenItem}
        onDismiss={onDismiss}
      />,
    );
    const bell = screen.getByRole("button", { name: "Ilmoitukset, 120 lukematonta" });
    expect(bell).toHaveTextContent("99+");
    fireEvent.click(bell);
    fireEvent.click(screen.getAllByRole("button", { name: "Poista ilmoitus" })[1]!);
    expect(onDismiss).toHaveBeenCalledWith(expect.objectContaining({ id: "2" }));
    fireEvent.click(screen.getByRole("button", { name: "Uusi liidi" }));
    expect(onOpenItem).toHaveBeenCalledWith(expect.objectContaining({ id: "1" }));
  });

  test("tyhjä lista", () => {
    render(<NotificationBell unreadCount={0} items={[]} open />);
    expect(screen.getByText("Ei uusia ilmoituksia.")).toBeInTheDocument();
  });
});

describe("Markdown", () => {
  test("raaka HTML ei renderöidy, ulkoinen linkki uuteen välilehteen", () => {
    const { container } = render(
      <Markdown nofollow>{"# Otsikko\n\n<script>x</script>\n\n[linkki](https://a.fi) ja [sisä](/b)\n\n| a | b |\n|---|---|\n| 1 | 2 |"}</Markdown>,
    );
    expect(container.querySelector("script")).toBeNull();
    const ext = screen.getByRole("link", { name: "linkki" });
    expect(ext).toHaveAttribute("target", "_blank");
    expect(ext).toHaveAttribute("rel", "noopener noreferrer nofollow");
    expect(screen.getByRole("link", { name: "sisä" })).not.toHaveAttribute("target");
    expect(screen.getByRole("table")).toBeInTheDocument();
  });
  test("linkTone vaihtaa linkin värin", () => {
    const { rerender } = render(<Markdown>{"[a](/a)"}</Markdown>);
    expect(screen.getByRole("link", { name: "a" })).toHaveClass("text-primary-strong");
    rerender(<Markdown linkTone="primary">{"[a](/a)"}</Markdown>);
    expect(screen.getByRole("link", { name: "a" })).toHaveClass("text-primary");
    expect(screen.getByRole("link", { name: "a" })).not.toHaveClass("text-primary-strong");
  });
  test("shiftHeadings laskee h1:n h2:ksi", () => {
    render(<Markdown shiftHeadings>{"# Otsikko"}</Markdown>);
    expect(screen.getByRole("heading", { level: 2, name: "Otsikko" })).toBeInTheDocument();
  });
});

describe("CommandPalette", () => {
  function Harness({ onSelect }: { onSelect: () => void }) {
    const [open, setOpen] = React.useState(false);
    useCommandPaletteShortcut(setOpen);
    return (
      <CommandPalette
        open={open}
        onOpenChange={setOpen}
        groups={[
          {
            id: "create",
            heading: "Luo",
            items: [
              { id: "company", label: "Uusi yritys", onSelect },
              { id: "deal", label: "Uusi kauppa", onSelect: () => {} },
            ],
          },
          { id: "empty", heading: "Tyhjä", items: [] },
        ]}
      />
    );
  }

  test("⌘K avaa, haku suodattaa ja valinta sulkee", () => {
    const onSelect = vi.fn();
    render(<Harness onSelect={onSelect} />);
    fireEvent.keyDown(document, { key: "k", metaKey: true });
    const input = screen.getByRole("combobox");
    expect(screen.queryByText("Tyhjä")).toBeNull();
    fireEvent.change(input, { target: { value: "yritys" } });
    expect(screen.queryByText("Uusi kauppa")).toBeNull();
    fireEvent.click(screen.getByText("Uusi yritys"));
    expect(onSelect).toHaveBeenCalled();
    expect(screen.queryByRole("combobox")).toBeNull();
  });

  test("openCommandPalette avaa ilman näppäintä", () => {
    render(<Harness onSelect={() => {}} />);
    act(() => openCommandPalette());
    expect(screen.getByRole("combobox")).toBeInTheDocument();
  });
});

describe("toast", () => {
  test("showToast ohjaa tyypin sonnerille", async () => {
    const { showToast } = await import("../src/ui/toaster");
    showToast("Tallennettu.", "success");
    showToast("Huom.");
    expect(toastFns.success).toHaveBeenCalledWith("Tallennettu.");
    expect(toastFns.info).toHaveBeenCalledWith("Huom.");
  });
});

describe("vientien rajat", () => {
  test("markdown-vienti on palvelinturvallinen, ui ja toast ovat asiakaskomponentteja", async () => {
    const { readFileSync } = await import("node:fs");
    const head = (f: string) => readFileSync(`${process.cwd()}/dist/${f}`, "utf8").slice(0, 40);
    expect(head("markdown.js")).not.toContain("use client");
    expect(head("index.js")).toContain("use client");
    expect(head("toast.js")).toContain("use client");
  });
});

describe("v0.4.1-korjaukset", () => {
  test("SidebarProvider lukee tallennetun tilan vasta mountin jälkeen", () => {
    window.localStorage.setItem("hyd", "true");
    const seen: boolean[] = [];
    function Probe() {
      const { collapsed } = useSidebar();
      seen.push(collapsed);
      return null;
    }
    render(
      <SidebarProvider storageKey="hyd" defaultCollapsed={false}>
        <Probe />
      </SidebarProvider>,
    );
    expect(seen[0]).toBe(false);
    expect(seen.at(-1)).toBe(true);
  });

  test("painike-SidebarItem välittää refin ja propsit", () => {
    const ref = React.createRef<HTMLElement>();
    render(
      <SidebarProvider defaultCollapsed={false}>
        <SidebarItem ref={ref} icon={<svg />} label="Uusi" aria-haspopup="dialog" />
      </SidebarProvider>,
    );
    const btn = screen.getByRole("button", { name: "Uusi" });
    expect(ref.current).toBe(btn);
    expect(btn).toHaveAttribute("aria-haspopup", "dialog");
  });

  test("portaalista kupliva klikkaus ei ole rivin klikkaus", () => {
    const tr = document.createElement("tr");
    const outside = document.createElement("div");
    expect(isInteractiveTarget(outside, tr)).toBe(true);
  });

  test("columnVisibility piilottaa sarakkeen ja nowrap estää rivityksen", () => {
    const { container } = render(
      <DataTable columns={columns} data={rows} columnVisibility={{ value: false }} nowrap stickyHeader />,
    );
    expect(screen.queryByRole("columnheader", { name: /Arvo/ })).toBeNull();
    expect(container.querySelector("table")).toHaveClass("[&_td]:whitespace-nowrap");
    expect(container.querySelector("thead")).toHaveClass("sticky");
  });
});

describe("v0.4.2-lisäykset", () => {
  test("formatRelativeTime", () => {
    const now = new Date("2026-12-01T12:00:00Z");
    const ago = (ms: number) => new Date(now.getTime() - ms);
    expect(formatRelativeTime(ago(30_000), now)).toBe("juuri nyt");
    expect(formatRelativeTime(ago(5 * 60_000), now)).toBe("5 min sitten");
    expect(formatRelativeTime(ago(3 * 3_600_000), now)).toBe("3 t sitten");
    expect(formatRelativeTime(ago(2 * 86_400_000), now)).toBe("2 pv sitten");
    expect(formatRelativeTime(ago(10 * 86_400_000), now)).not.toContain("sitten");
  });

  test("NotificationBell: ikoni, lataus ja virhe", () => {
    const { rerender } = render(
      <NotificationBell
        open
        unreadCount={1}
        items={[{ id: "1", title: "Uusi", createdAt: new Date(), icon: <svg data-testid="ikoni" /> }]}
      />,
    );
    expect(screen.getByTestId("ikoni")).toBeInTheDocument();
    expect(screen.getByText("juuri nyt")).toBeInTheDocument();
    rerender(<NotificationBell open unreadCount={0} items={[]} loading />);
    expect(screen.getByText("Ladataan…")).toBeInTheDocument();
    rerender(<NotificationBell open unreadCount={0} items={[]} error="Haku epäonnistui." />);
    expect(screen.getByRole("alert")).toHaveTextContent("Haku epäonnistui.");
  });

  test("AccountMenu: brändin logo ja Hallitse tiliä samaan välilehteen", () => {
    render(
      <AccountMenu
        user={{ name: "Maija" }}
        brands={[
          { id: "b1", name: "Acme", logoUrl: "https://x/logo.png" },
          { id: "b2", name: "Toinen" },
        ]}
        currentBrandId="b1"
        manageAccountTarget="_self"
      />,
    );
    const trigger = screen.getByRole("button", { name: "Maija" });
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "Enter" });
    const menu = screen.getByRole("menu");
    expect(menu.querySelector('img[src="https://x/logo.png"]')).not.toBeNull();
    expect(within(menu).getByRole("menuitem", { name: /Hallitse tiliä/ })).not.toHaveAttribute("target");
  });

  test("korostettu laskuri", () => {
    render(
      <Tabs defaultValue="a">
        <TabsList>
          <TabsTrigger value="a" count={2} countTone="primary">
            Odottaa
          </TabsTrigger>
        </TabsList>
      </Tabs>,
    );
    expect(screen.getByText("2")).toHaveAttribute("data-tone", "primary");
  });

  test("Markdown null piirtää tyhjän, Pagination hyväksyy elementtitekstit", () => {
    const { container } = render(<Markdown>{null}</Markdown>);
    expect(container).toBeEmptyDOMElement();
    const { container: c2 } = render(<Markdown className="line-clamp-3">{"a\n\nb"}</Markdown>);
    expect(c2.firstElementChild).not.toHaveClass("flex");
    render(
      <Pagination
        page={1}
        pageSize={10}
        total={30}
        onPageChange={() => {}}
        labels={{ range: (f, t, n) => <strong>{`${f}-${t} (${n})`}</strong> }}
      />,
    );
    expect(screen.getByText("1-10 (30)").tagName).toBe("STRONG");
  });

  test("cssVar={false} ei kirjoita --sidebar-widthiä", () => {
    document.documentElement.style.setProperty("--sidebar-width", "123px");
    render(
      <SidebarProvider cssVar={false} defaultCollapsed={false}>
        <span />
      </SidebarProvider>,
    );
    expect(document.documentElement.style.getPropertyValue("--sidebar-width")).toBe("123px");
  });
});

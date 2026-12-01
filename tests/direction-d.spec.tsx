import { describe, expect, test, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { RascalLinkProvider } from "../src/ui/link";
import { useState } from "react";
import { BigNumber } from "../src/ui/big-number";
import { ListRow } from "../src/ui/list-row";
import { PageHeader, SearchPill } from "../src/ui/page-header";
import { SegmentedControl } from "../src/ui/segmented-control";
import { SelectableTile } from "../src/ui/selectable-tile";
import { StatTile } from "../src/ui/stat-tile";
import { TrendLabel } from "../src/ui/trend-label";

describe("PageHeader", () => {
  test("label kertoo paikan ja otsikko on h1-lause", () => {
    render(
      <PageHeader
        label="Etusivu"
        title="Kaksi julkaisua jäljessä. Kolme karusellia korjaa sen."
        search={<SearchPill onClick={() => {}} />}
        actions={<button>Tarkista</button>}
      />,
    );
    expect(screen.getByText("Etusivu")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Kaksi julkaisua jäljessä.",
    );
    const search = screen.getByRole("button", { name: /Hae/ });
    expect(search).toHaveAttribute("aria-keyshortcuts", "Meta+K Control+K");
    expect(search).toHaveTextContent("⌘K");
  });

  test("ilman toimintoja label näkyy kerran", () => {
    render(<PageHeader label="Strategia" title="Joulukuu on tahdissa." />);
    expect(screen.getAllByText("Strategia")).toHaveLength(1);
  });
});

describe("TrendLabel", () => {
  test.each([
    ["up", "success", "▲"],
    ["flat", "neutral", "▬"],
    ["down", "destructive", "▼"],
  ] as const)(
    "%s: sävy %s ja nuoli %s sanan kanssa",
    (direction, tone, arrow) => {
      render(<TrendLabel direction={direction}>Tahdissa</TrendLabel>);
      const el = screen.getByText("Tahdissa");
      expect(el).toHaveAttribute("data-tone", tone);
      expect(el).toHaveTextContent(`${arrow}Tahdissa`);
    },
  );

  test("tone ohittaa oletuksen", () => {
    render(
      <TrendLabel direction="flat" tone="warning">
        Vähän jäljessä
      </TrendLabel>,
    );
    expect(screen.getByText("Vähän jäljessä")).toHaveClass(
      "text-warning-strong",
    );
  });
});

describe("BigNumber ja StatTile", () => {
  test("luku on Geist Monolla ja tavoite himmeänä", () => {
    render(<BigNumber value="6" of="12" unit="julkaisua" />);
    expect(screen.getByText("6")).toHaveClass("numeric");
    expect(screen.getByText("/ 12")).toHaveClass("text-muted-foreground");
    expect(screen.getByText("julkaisua")).toBeInTheDocument();
  });

  test("StatTile näyttää / tavoitteen ja trendin sanana", () => {
    render(
      <StatTile
        label="Julkaisut"
        value="6"
        of="12"
        trend={{ direction: "flat", text: "Vähän jäljessä", tone: "warning" }}
      />,
    );
    expect(screen.getByText("/ 12")).toBeInTheDocument();
    expect(screen.getByText("Vähän jäljessä")).toHaveAttribute(
      "data-tone",
      "warning",
    );
  });
});


function Segmented() {
  const [value, setValue] = useState<"month" | "year" | "week">("month");
  return (
    <SegmentedControl
      aria-label="Näkymä"
      value={value}
      onChange={setValue}
      options={[
        { value: "week", label: "Viikko", disabled: true },
        { value: "month", label: "Kuukausi" },
        { value: "year", label: "Vuosi" },
      ]}
    />
  );
}

describe("SegmentedControl", () => {
  test("radiogroup: vain valittu on Tab-järjestyksessä", () => {
    render(<Segmented />);
    expect(
      screen.getByRole("radiogroup", { name: "Näkymä" }),
    ).toBeInTheDocument();
    const month = screen.getByRole("radio", { name: "Kuukausi" });
    const year = screen.getByRole("radio", { name: "Vuosi" });
    expect(month).toHaveAttribute("aria-checked", "true");
    expect(month).toHaveAttribute("tabindex", "0");
    expect(year).toHaveAttribute("tabindex", "-1");
  });

  test("nuolet siirtävät valintaa ja ohittavat estetyn", () => {
    render(<Segmented />);
    const month = screen.getByRole("radio", { name: "Kuukausi" });
    fireEvent.keyDown(month, { key: "ArrowRight" });
    const year = screen.getByRole("radio", { name: "Vuosi" });
    expect(year).toHaveAttribute("aria-checked", "true");
    expect(year).toHaveFocus();
    fireEvent.keyDown(year, { key: "ArrowRight" });
    expect(screen.getByRole("radio", { name: "Kuukausi" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    fireEvent.keyDown(screen.getByRole("radio", { name: "Kuukausi" }), {
      key: "End",
    });
    expect(screen.getByRole("radio", { name: "Vuosi" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
  });

  test.each([
    ["valittu vaihtoehto on estetty", "week"],
    ["arvoa ei löydy vaihtoehdoista", "day"],
  ] as const)(
    "Tab-pysäkki on ensimmäinen käytettävä, kun %s",
    (_case, value) => {
      render(
        <SegmentedControl
          aria-label="Näkymä"
          value={value as "week"}
          onChange={() => {}}
          options={[
            { value: "week", label: "Viikko", disabled: true },
            { value: "month", label: "Kuukausi" },
            { value: "year", label: "Vuosi" },
          ]}
        />,
      );
      const radios = screen.getAllByRole("radio");
      const stops = radios.filter((r) => r.getAttribute("tabindex") === "0");
      expect(stops.map((r) => r.textContent)).toEqual(["Kuukausi"]);
      // aria-checked seuraa edelleen ohjattua arvoa
      expect(screen.getByRole("radio", { name: "Kuukausi" })).toHaveAttribute(
        "aria-checked",
        "false",
      );
      expect(screen.getByRole("radio", { name: "Viikko" })).toHaveAttribute(
        "aria-checked",
        value === "week" ? "true" : "false",
      );
    },
  );

  test("napsautus valitsee", () => {
    render(<Segmented />);
    fireEvent.click(screen.getByRole("radio", { name: "Vuosi" }));
    expect(screen.getByRole("radio", { name: "Vuosi" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
  });
});

describe("napsautettava ListRow", () => {
  test("onSelect tekee rivistä painikkeen ja toiminto pysyy erillään", () => {
    const onSelect = vi.fn();
    const onAction = vi.fn();
    render(
      <ul>
        <ListRow
          title="Konearki 2"
          description="Sarjan osa 2 / 4"
          onSelect={onSelect}
          action={<button onClick={onAction}>Avaa</button>}
        />
      </ul>,
    );
    fireEvent.click(screen.getByRole("button", { name: /Konearki 2/ }));
    expect(onSelect).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Avaa" }));
    expect(onAction).toHaveBeenCalled();
  });

  test("href tekee rivistä linkin", () => {
    render(
      <>
        <ul>
          <ListRow title="Strategia" href="/strategy" selected />
        </ul>
      </>,
    );
    const link = screen.getByRole("link", { name: "Strategia" });
    expect(link).toHaveAttribute("href", "/strategy");
    expect(link).toHaveAttribute("aria-current", "true");
  });
});

describe("SelectableTile", () => {
  test("onClick: painike, selected = aria-pressed", () => {
    const onClick = vi.fn();
    render(
      <SelectableTile selected onClick={onClick}>
        Kävijät
      </SelectableTile>,
    );
    const tile = screen.getByRole("button", { name: "Kävijät" });
    expect(tile).toHaveAttribute("aria-pressed", "true");
    expect(tile).toHaveAttribute("type", "button");
    fireEvent.click(tile);
    expect(onClick).toHaveBeenCalled();
  });

  test("href: linkki", () => {
    render(
      <>
        <SelectableTile href="/posts">Julkaisut</SelectableTile>
      </>,
    );
    expect(screen.getByRole("link", { name: "Julkaisut" })).toHaveAttribute(
      "href",
      "/posts",
    );
  });
});


describe("RascalLinkProvider", () => {
  test("sovelluksen linkkikomponentti saa href-propin", () => {
    const AppLink = ({ href, ...p }: { href: string } & React.ComponentProps<"a">) => (
      <a data-app-link="" href={`/app${href}`} {...p} />
    );
    render(
      <RascalLinkProvider component={AppLink}>
        <SelectableTile href="/posts">Julkaisut</SelectableTile>
      </RascalLinkProvider>,
    );
    const link = screen.getByRole("link", { name: "Julkaisut" });
    expect(link).toHaveAttribute("href", "/app/posts");
    expect(link).toHaveAttribute("data-app-link");
  });
});

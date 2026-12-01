import { describe, expect, test, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ActionCard } from "../src/ui/action-card";
import { Card } from "../src/ui/card";
import { Chip } from "../src/ui/chip";
import { EmptyState } from "../src/ui/empty-state";
import { ListRow } from "../src/ui/list-row";
import { StatTile } from "../src/ui/stat-tile";
import { StatusLine } from "../src/ui/status-line";
import { BarChart, LineChart, PaceChart } from "../src/ui/chart";

const toast = vi.hoisted(() => vi.fn());
vi.mock("sonner", () => ({ toast }));

describe("Card", () => {
  test("otsikko nimeää alueen ja toiminto näkyy", () => {
    render(
      <Card
        title="Tässä kuussa"
        description="Mitä kuussa tehdään."
        action={<button>Avaa</button>}
      >
        sisältö
      </Card>,
    );
    const region = screen.getByRole("region", { name: "Tässä kuussa" });
    expect(region).toHaveTextContent("Mitä kuussa tehdään.");
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Tässä kuussa",
    );
    expect(screen.getByRole("button", { name: "Avaa" })).toBeInTheDocument();
  });
});

describe("ActionCard", () => {
  test("action-sävy: otsikko, syy ja yksi toiminto", () => {
    render(
      <ActionCard
        title="Joulukuun suunnitelma on valmis"
        description="Tarkista ja hyväksy."
        action={<button>Tarkista ja hyväksy</button>}
      />,
    );
    expect(
      screen.getByRole("heading", { name: "Joulukuun suunnitelma on valmis" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Tarkista ja hyväksy.")).toBeInTheDocument();
  });

  test("quiet-sävy on pelkkä vahvistusrivi ilman otsikkoa", () => {
    const { container } = render(
      <ActionCard tone="quiet" title="Joulukuu on käynnissä." />,
    );
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    expect(container.firstChild).toHaveAttribute("data-tone", "quiet");
  });
});

describe("Chip", () => {
  test("sävy näkyy datana ja teksti kertoo merkityksen", () => {
    render(<Chip tone="success">Julkaistu</Chip>);
    expect(screen.getByText("Julkaistu")).toHaveAttribute(
      "data-tone",
      "success",
    );
  });
});

describe("ListRow", () => {
  test("näyttää otsikon, kuvauksen, merkit ja toiminnon", () => {
    render(
      <ul>
        <ListRow
          title="Konearki 2"
          description="Sarjan osa 2 / 4"
          meta={<Chip>Luonnos</Chip>}
          action={<button>Avaa</button>}
        />
      </ul>,
    );
    const row = screen.getByRole("listitem");
    expect(row).toHaveTextContent("Konearki 2");
    expect(row).toHaveTextContent("Sarjan osa 2 / 4");
    expect(row).toHaveTextContent("Luonnos");
  });
});

describe("StatTile", () => {
  test("lasku on huono, ellei toisin sanota", () => {
    render(
      <StatTile
        label="Julkaisut"
        value="6"
        trend={{ direction: "down", text: "1 tahtia jäljessä" }}
      />,
    );
    expect(screen.getByText("1 tahtia jäljessä")).toHaveClass(
      "text-destructive-strong",
    );
  });

  test("positive kääntää merkityksen", () => {
    render(
      <StatTile
        label="Vastausaika"
        value="2"
        trend={{ direction: "down", text: "nopeampi", positive: true }}
      />,
    );
    expect(screen.getByText("nopeampi")).toHaveClass("text-success-strong");
  });
});

describe("StatusLine", () => {
  test("näyttää enintään kolme lausetta", () => {
    render(
      <StatusLine
        title="Tilanne"
        items={["a", "b", "c", "d"].map((k) => ({
          key: k,
          text: `lause ${k}`,
        }))}
      />,
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByRole("region", { name: "Tilanne" })).toBeInTheDocument();
  });

  test("ei piirrä mitään ilman lauseita", () => {
    const { container } = render(<StatusLine title="Tilanne" items={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("EmptyState", () => {
  test("kertoo mitä tehdä", () => {
    render(
      <EmptyState
        title="Ei vielä ideoita"
        description="Tee haastattelu."
        action={<button>Siirry haastatteluun</button>}
      />,
    );
    expect(screen.getByText("Ei vielä ideoita")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Siirry haastatteluun" }),
    ).toBeInTheDocument();
  });
});

describe("kaaviot", () => {
  test("viivakaaviolla on sanallinen kuvaus ja selite usealle sarjalle", () => {
    render(
      <LineChart
        label="Kävijät nousivat"
        series={[
          { id: "a", label: "Joulukuu", values: [1, 2] },
          { id: "b", label: "Marraskuu", values: [1, 1], dashed: true },
        ]}
      />,
    );
    expect(
      screen.getByRole("img", { name: "Kävijät nousivat" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Marraskuu")).toBeInTheDocument();
  });

  test("palkkikaavio näyttää arvot tekstinä", () => {
    render(
      <BarChart
        label="Julkaisut kanavittain"
        bars={[
          { key: "li", label: "LinkedIn", value: 5 },
          { key: "fb", label: "Facebook", value: 3, valueLabel: "3 kpl" },
        ]}
      />,
    );
    expect(screen.getByText("5")).toBeInTheDocument();
    expect(screen.getByText("3 kpl")).toBeInTheDocument();
  });

  test("tahtikaavion pisteillä on nimet", () => {
    render(
      <PaceChart
        actualPath="M0,1 L0.5,0.5"
        pacePath="M0,1 L1,0"
        markers={[{ key: "3", x: 0.1, y: 0.9, label: "2 julkaisua 3.12." }]}
        legend={{ actual: "Toteuma", pace: "Tahti" }}
      />,
    );
    expect(
      screen.getByRole("img", { name: "2 julkaisua 3.12." }),
    ).toBeInTheDocument();
    expect(screen.getByText("Tahti")).toBeInTheDocument();
  });
});

describe("showUndoToast", () => {
  test("näyttää Kumoa-toiminnon ja kutsuu onUndo", async () => {
    const { showUndoToast, UNDO_TOAST_DURATION } = await import("../src/ui/undo-toast");
    const onUndo = vi.fn();
    showUndoToast({ message: "Rascal siirsi julkaisun torstaille.", onUndo });
    expect(toast).toHaveBeenCalledWith(
      "Rascal siirsi julkaisun torstaille.",
      expect.objectContaining({
        duration: UNDO_TOAST_DURATION,
        action: expect.objectContaining({ label: "Kumoa" }),
      }),
    );
    const opts = toast.mock.calls[0]?.[1] as {
      action: { onClick: () => void };
    };
    opts.action.onClick();
    expect(onUndo).toHaveBeenCalled();
  });
});

describe("painikkeet listoissa", () => {
  test("toiminto on painettavissa", () => {
    const onClick = vi.fn();
    render(
      <ul>
        <ListRow title="x" action={<button onClick={onClick}>Avaa</button>} />
      </ul>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Avaa" }));
    expect(onClick).toHaveBeenCalled();
  });
});

import { describe, expect, test, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Plus } from "lucide-react";
import { Button } from "../src/ui/button";

describe("Button", () => {
  // Teeman base-kerros piirtää kaikkiin painikkeisiin ja linkkeihin kiinteän
  // 2 px:n fokusrenkaan (theme.css). outline-none utilities-kerroksessa
  // peittäisi sen, ja jäljelle jäisi vain haalea puoliläpinäkyvä rengas.
  test.each([
    ["painike", <Button key="b">Tallenna</Button>],
    [
      "linkki (asChild)",
      <Button key="a" asChild>
        <a href="/x">Avaa</a>
      </Button>,
    ],
  ] as const)("%s ei piilota teeman fokusrengasta", (_name, element) => {
    const { container } = render(element);
    const el = container.firstElementChild as HTMLElement;
    expect(el.className).not.toMatch(/(^|\s)outline-(none|hidden)(\s|$)/);
  });

  test("oletuksena primary ja md", () => {
    render(<Button>Hyväksy suunnitelma</Button>);
    const btn = screen.getByRole("button", { name: "Hyväksy suunnitelma" });
    expect(btn).toHaveAttribute("data-variant", "primary");
    expect(btn).toHaveAttribute("data-size", "md");
    expect(btn).toHaveAttribute("data-slot", "button");
  });

  test.each([
    ["default", "primary"],
    ["accent", "primary"],
    ["outline", "secondary"],
    ["danger", "destructive"],
    ["error", "destructive"],
    ["empty", "ghost"],
    ["success", "success"],
  ] as const)("vanha variantti %s näkyy muodossa %s", (legacy, canonical) => {
    render(<Button variant={legacy}>Tallenna</Button>);
    expect(screen.getByRole("button")).toHaveAttribute(
      "data-variant",
      canonical,
    );
  });

  test.each([
    ["default", "md"],
    ["small", "sm"],
    ["xl", "lg"],
  ] as const)("vanha koko %s näkyy muodossa %s", (legacy, canonical) => {
    render(<Button size={legacy}>Tallenna</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("data-size", canonical);
  });

  test("loading estää painalluksen ja kertoo kiireestä", () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Tallennetaan
      </Button>,
    );
    const btn = screen.getByRole("button", { name: "Tallennetaan" });
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute("aria-busy", "true");
    fireEvent.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  test("pelkän ikonin painikkeella on nimi", () => {
    render(
      <Button size="icon" aria-label="Lisää julkaisu">
        <Plus />
      </Button>,
    );
    expect(
      screen.getByRole("button", { name: "Lisää julkaisu" }),
    ).toHaveAttribute("data-size", "icon");
  });

  test("pelkän ikonin painike ilman nimeä on tyyppivirhe", () => {
    // @ts-expect-error size="icon" vaatii aria-labelin tai aria-labelledbyn
    const el = <Button size="icon">x</Button>;
    expect(el).toBeTruthy();
  });

  test("asChild siirtää luokat lapselle", () => {
    render(
      <Button asChild variant="secondary">
        <a href="/strategia">Avaa strategia</a>
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Avaa strategia" });
    expect(link).toHaveAttribute("data-variant", "secondary");
  });

  test.each([
    ["disabled", { disabled: true }],
    ["loading", { loading: true }],
  ] as const)(
    "asChild + %s: linkki ei aktivoidu eikä lapsen onClick aja",
    (_name, flags) => {
      const onClick = vi.fn();
      render(
        <Button asChild {...flags}>
          <a href="/strategia" onClick={onClick}>
            Avaa strategia
          </a>
        </Button>,
      );
      const link = screen.getByRole("link", { name: "Avaa strategia" });
      expect(link).toHaveAttribute("aria-disabled", "true");
      // Enter linkin päällä laukaisee selaimessa click-tapahtuman, joten
      // sama tarkistus kattaa hiiren ja näppäimistön.
      const notCancelled = fireEvent.click(link);
      expect(notCancelled).toBe(false);
      expect(onClick).not.toHaveBeenCalled();
    },
  );

  test("asChild ilman disabledia toimii tavallisesti", () => {
    const onClick = vi.fn();
    render(
      <Button asChild>
        <a href="/strategia" onClick={onClick}>
          Avaa strategia
        </a>
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Avaa strategia" });
    expect(link).not.toHaveAttribute("aria-disabled");
    fireEvent.click(link);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

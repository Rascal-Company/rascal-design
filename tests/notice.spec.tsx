import { describe, expect, test, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  Notice,
  noticeActionClass,
  noticeDestructiveActionClass,
  noticePrimaryActionClass,
} from "../src/ui/notice";

describe("Notice", () => {
  test("shows title, body and action, and keeps the caller's role", () => {
    render(
      <Notice
        tone="warning"
        role="note"
        title="Perusta on kesken"
        action={<a href="/perusta">Täydennä perusta</a>}
      >
        Sisältö kirjoitetaan näiden vastausten pohjalta.
      </Notice>,
    );
    const note = screen.getByRole("note");
    expect(note).toHaveAttribute("data-tone", "warning");
    expect(screen.getByText("Perusta on kesken")).toBeInTheDocument();
    expect(
      screen.getByText("Sisältö kirjoitetaan näiden vastausten pohjalta."),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Täydennä perusta" }),
    ).toBeInTheDocument();
  });

  test("body without a title reads as the main text", () => {
    render(<Notice tone="error">Lataus epäonnistui.</Notice>);
    expect(screen.getByText("Lataus epäonnistui.")).toHaveClass(
      "text-foreground",
    );
  });

  test("body under a title is the secondary text", () => {
    render(
      <Notice tone="info" title="Otsikko">
        Selitys
      </Notice>,
    );
    expect(screen.getByText("Selitys")).toHaveClass("text-muted-foreground");
  });

  test("draws the tone icon unless icon is turned off", () => {
    const { container, rerender } = render(<Notice tone="success">OK</Notice>);
    expect(container.querySelector("svg")).not.toBeNull();
    rerender(
      <Notice tone="success" icon={false}>
        OK
      </Notice>,
    );
    expect(container.querySelector("svg")).toBeNull();
  });

  test("renders a ready-made icon element as is", () => {
    render(
      <Notice tone="info" icon={<span data-testid="spinner" />}>
        Ladataan
      </Notice>,
    );
    expect(screen.getByTestId("spinner")).toBeInTheDocument();
  });

  test("dismiss button calls the handler with its label", () => {
    const onDismiss = vi.fn();
    render(
      <Notice tone="success" onDismiss={onDismiss} dismissLabel="Piilota">
        Tallennettu
      </Notice>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Piilota" }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  test("has no dismiss button without a handler", () => {
    render(<Notice tone="warning">Huom</Notice>);
    expect(screen.queryByRole("button")).toBeNull();
  });

  test.each([
    ["outline", noticeActionClass],
    ["primary", noticePrimaryActionClass],
    ["destructive", noticeDestructiveActionClass],
  ])("%s action class carries its own padding, radius and border", (_, cls) => {
    // The global button rule is gone (RAS-1623): no !important needed.
    expect(cls.split(" ")).toEqual(
      expect.arrayContaining(["px-3", "rounded-field", "border-0"]),
    );
    expect(cls).not.toMatch(/!/);
  });
});

import * as React from "react";
import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { Button } from "../src/ui/button";
import { Input } from "../src/ui/input";
import { Textarea } from "../src/ui/textarea";
import { Checkbox } from "../src/ui/checkbox";
import { Switch } from "../src/ui/switch";
import { Label } from "../src/ui/label";
import * as AlertDialogUi from "../src/ui/alert-dialog";
import * as DialogUi from "../src/ui/dialog";
import * as DropdownMenuUi from "../src/ui/dropdown-menu";
import * as PopoverUi from "../src/ui/popover";
import * as SelectUi from "../src/ui/select";
import * as TooltipUi from "../src/ui/tooltip";

/**
 * Ref välittyy myös React 18:ssa (rascal-admin): react-hook-formin
 * register() ja Radixin asChild tarvitsevat sen.
 */
describe("forwardRef", () => {
  it.each([
    ["Button", (r: React.Ref<never>) => <Button ref={r}>OK</Button>, HTMLButtonElement],
    ["Input", (r: React.Ref<never>) => <Input ref={r} />, HTMLInputElement],
    ["Textarea", (r: React.Ref<never>) => <Textarea ref={r} />, HTMLTextAreaElement],
    ["Checkbox", (r: React.Ref<never>) => <Checkbox ref={r} />, HTMLButtonElement],
    ["Switch", (r: React.Ref<never>) => <Switch ref={r} />, HTMLButtonElement],
    ["Label", (r: React.Ref<never>) => <Label ref={r}>Nimi</Label>, HTMLLabelElement],
  ] as const)("%s välittää refin", (_n, el, Type) => {
    const ref = React.createRef<HTMLElement>();
    render(el(ref as React.Ref<never>));
    expect(ref.current).toBeInstanceOf(Type);
  });
});

describe("Checkbox indeterminate", () => {
  it("näyttää välitilan", () => {
    render(<Checkbox checked="indeterminate" aria-label="Kaikki" />);
    const box = document.querySelector('[data-slot="checkbox"]');
    expect(box).toHaveAttribute("data-state", "indeterminate");
  });
});

/**
 * Radix-käärijät React 18:ssa: funktio ei saa refiä propsina, joten jokainen
 * DOM-elementin piirtävä käärijä on forwardRef-komponentti. Testit ajetaan
 * React 19:llä, jossa ref kulkee propsina joka tapauksessa, joten
 * renderöintitesti ei paljastaisi puutetta. Siksi tarkistetaan sopimus.
 * Esimerkki, joka hajoaa ilman tätä: <TooltipTrigger asChild><DialogTrigger>.
 */

/** Juuret, portaalit ja providerit eivät piirrä DOM-elementtiä. */
const NO_DOM = new Set([
  "AlertDialog",
  "AlertDialogPortal",
  "Dialog",
  "DialogPortal",
  "DropdownMenu",
  "DropdownMenuPortal",
  "DropdownMenuSub",
  "Popover",
  "Select",
  "Tooltip",
  "TooltipProvider",
]);

const FORWARD_REF = Symbol.for("react.forward_ref");

describe("Radix-käärijät välittävät refin myös React 18:ssa", () => {
  const modules = {
    AlertDialogUi,
    DialogUi,
    DropdownMenuUi,
    PopoverUi,
    SelectUi,
    TooltipUi,
  };
  const wrappers = Object.values(modules).flatMap((mod) =>
    Object.entries(mod).filter(([name]) => !NO_DOM.has(name)),
  );

  it("lista ei ole tyhjä", () => {
    expect(wrappers.length).toBeGreaterThan(40);
  });

  it.each(wrappers)("%s on forwardRef", (_name, component) => {
    expect((component as { $$typeof?: symbol }).$$typeof).toBe(FORWARD_REF);
  });

  it("DialogContentin ref osoittaa sisältöelementtiin", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <DialogUi.Dialog open>
        <DialogUi.DialogContent ref={ref} aria-describedby={undefined}>
          <DialogUi.DialogTitle>Otsikko</DialogUi.DialogTitle>
        </DialogUi.DialogContent>
      </DialogUi.Dialog>,
    );
    expect(ref.current).toHaveAttribute("data-slot", "dialog-content");
  });
});

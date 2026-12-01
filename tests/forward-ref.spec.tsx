import * as React from "react";
import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { Button } from "../src/ui/button";
import { Input } from "../src/ui/input";
import { Textarea } from "../src/ui/textarea";
import { Checkbox } from "../src/ui/checkbox";
import { Switch } from "../src/ui/switch";
import { Label } from "../src/ui/label";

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

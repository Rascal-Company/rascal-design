import { describe, it, expect } from "vitest";
import { cn } from "../src/lib/utils";

describe("cn ja tyylikirjaston tokenit", () => {
  it("tekstikoko ja tekstiväri eivät kumoa toisiaan", () => {
    expect(cn("text-body-sm", "text-muted-foreground")).toBe(
      "text-body-sm text-muted-foreground",
    );
    expect(cn("text-caption text-success-strong")).toBe(
      "text-caption text-success-strong",
    );
  });

  it("myöhempi koko voittaa aiemman", () => {
    expect(cn("text-body-sm", "text-caption")).toBe("text-caption");
    expect(cn("text-sm", "text-body")).toBe("text-body");
  });

  it("pyöristys ja varjo tunnetaan", () => {
    expect(cn("rounded-md", "rounded-card")).toBe("rounded-card");
    expect(cn("shadow-sm", "shadow-raised")).toBe("shadow-raised");
  });
});

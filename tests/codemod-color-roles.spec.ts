import { describe, it, expect } from "vitest";
import { transform } from "../scripts/codemod-color-roles";

const t = (s: string) => transform(s).out;

describe("codemod-color-roles", () => {
  it("neutraalit rooleiksi", () => {
    expect(
      t('className="text-gray-500 bg-gray-50 border-gray-200 text-slate-900"'),
    ).toBe(
      'className="text-muted-foreground bg-muted border-border text-foreground"',
    );
    expect(
      t('className="bg-gray-200 divide-gray-100 hover:bg-slate-100"'),
    ).toBe('className="bg-border divide-border hover:bg-muted"');
  });

  it("tilavärit strong- ja subtle-rooleiksi", () => {
    expect(
      t('className="bg-emerald-50 text-emerald-700 border-emerald-200"'),
    ).toBe(
      'className="bg-success-subtle text-success-strong border-success/30"',
    );
    expect(
      t(
        'className="text-amber-500 bg-red-500 bg-emerald-600 text-rose-800 bg-blue-50"',
      ),
    ).toBe(
      'className="text-warning bg-destructive bg-success-strong text-destructive-strong bg-info-subtle"',
    );
  });

  it("primary-teksti on aina luettava", () => {
    expect(t('className="text-primary-600 bg-primary-50 bg-primary-600"')).toBe(
      'className="text-primary-strong bg-primary-subtle bg-primary-hover"',
    );
  });

  it("säilyttää muuntimet, läpinäkyvyyden ja huutomerkin", () => {
    expect(t('className="sm:hover:bg-emerald-500/20 text-gray-500!"')).toBe(
      'className="sm:hover:bg-success/20 text-muted-foreground!"',
    );
    expect(t('className="bg-red-200/50"')).toBe(
      'className="bg-destructive/30"',
    );
  });

  it("poistaa dark:-sävyt ja siistii välit", () => {
    expect(
      t(
        'className="bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"',
      ),
    ).toBe('className="bg-success-subtle text-success-strong"');
  });

  it("ei koske koristeväreihin eikä liukuväreihin", () => {
    const src =
      'className="bg-violet-100 text-teal-700 from-blue-500 to-emerald-500"';
    expect(t(src)).toBe(src);
  });

  it("laskee vaihdot", () => {
    expect(transform('"text-gray-500 bg-violet-50"').count).toBe(1);
  });
});

describe("sininen aksentti", () => {
  it("blue -> primary ja orange -> warning", async () => {
    const { setAccent } = await import("../scripts/codemod-color-roles");
    setAccent("blue");
    try {
      expect(transform('className="bg-blue-600 text-orange-700"').out).toBe(
        'className="bg-primary-hover text-warning-strong"',
      );
    } finally {
      setAccent("orange");
    }
  });
});

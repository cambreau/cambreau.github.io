import { describe, expect, it } from "vitest";
import { interpolate, localize, pluralize } from "./i18n";

describe("localize", () => {
  it("returns the value of the requested locale", () => {
    expect(localize({ fr: "Bonjour", en: "Hello" }, "en")).toBe("Hello");
  });
});

describe("interpolate", () => {
  it("replaces known placeholders", () => {
    expect(
      interpolate("© {year} {name}", { year: 2026, name: "Camille" }),
    ).toBe("© 2026 Camille");
  });

  it("leaves unknown placeholders untouched", () => {
    expect(interpolate("Bonjour {name}", {})).toBe("Bonjour {name}");
  });
});

describe("pluralize", () => {
  const forms = {
    zero: "Aucun",
    one: "{count} projet",
    other: "{count} projets",
  };

  it("uses the zero form when provided", () => {
    expect(pluralize("fr", 0, forms)).toBe("Aucun");
  });

  it("follows French rules (0 and 1 are singular)", () => {
    const { zero: _zero, ...withoutZero } = forms;
    expect(pluralize("fr", 0, withoutZero)).toBe("0 projet");
    expect(pluralize("fr", 1, forms)).toBe("1 projet");
    expect(pluralize("fr", 2, forms)).toBe("2 projets");
  });

  it("follows English rules (0 is plural)", () => {
    const english = { one: "{count} project", other: "{count} projects" };
    expect(pluralize("en", 0, english)).toBe("0 projects");
    expect(pluralize("en", 1, english)).toBe("1 project");
  });
});

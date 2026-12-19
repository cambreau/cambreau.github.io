import { describe, expect, it } from "vitest";
import { isLocale, matchLocale } from "./config";

describe("isLocale", () => {
  it("recognizes supported locales", () => {
    expect(isLocale("fr")).toBe(true);
    expect(isLocale("de")).toBe(false);
  });
});

describe("matchLocale", () => {
  it("keeps the first supported locale", () => {
    expect(matchLocale(["de-DE", "en-US", "fr-CA"])).toBe("en");
  });

  it("falls back to the default locale", () => {
    expect(matchLocale(["de-DE"])).toBe("fr");
    expect(matchLocale([])).toBe("fr");
  });
});

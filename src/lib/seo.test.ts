import { describe, expect, it } from "vitest";
import { routes } from "./routes";
import { buildAlternates, toOpenGraphLocale } from "./seo";

describe("buildAlternates", () => {
  it("lists every locale and points x-default to the default locale", () => {
    expect(buildAlternates(routes.projects, "en")).toEqual({
      canonical: "/en/projects/",
      languages: {
        "fr-CA": "/fr/projects/",
        "en-CA": "/en/projects/",
        "x-default": "/fr/projects/",
      },
    });
  });

  it("supports pages with parameters", () => {
    const alternates = buildAlternates(
      (locale) => routes.project(locale, "demo"),
      "fr",
    );
    expect(alternates.canonical).toBe("/fr/projects/demo/");
  });
});

describe("toOpenGraphLocale", () => {
  it("uses an underscore separator", () => {
    expect(toOpenGraphLocale("fr")).toBe("fr_CA");
  });
});

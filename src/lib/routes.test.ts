import { describe, expect, it } from "vitest";
import {
  isActivePath,
  routes,
  switchLocalePath,
  withSearch,
  withTrailingSlash,
} from "./routes";

describe("routes", () => {
  it("builds paths with the locale and a trailing slash", () => {
    expect(routes.home("fr")).toBe("/fr/");
    expect(routes.project("en", "my-project")).toBe("/en/projects/my-project/");
  });
});

describe("withTrailingSlash", () => {
  it("adds the slash only when it is missing", () => {
    expect(withTrailingSlash("/fr/projects")).toBe("/fr/projects/");
    expect(withTrailingSlash("/fr/projects/")).toBe("/fr/projects/");
    expect(withTrailingSlash("")).toBe("/");
  });
});

describe("switchLocalePath", () => {
  it("swaps the locale and keeps the rest of the path", () => {
    expect(switchLocalePath("/fr/projects/my-project/", "en")).toBe(
      "/en/projects/my-project/",
    );
  });

  it("adds the trailing slash when the current path has none", () => {
    expect(switchLocalePath("/fr", "en")).toBe("/en/");
    expect(switchLocalePath("/fr/projects", "en")).toBe("/en/projects/");
  });

  it("returns the target home page when the path has no locale", () => {
    expect(switchLocalePath("/", "en")).toBe("/en/");
    expect(switchLocalePath("/inconnu/", "fr")).toBe("/fr/");
  });
});

describe("isActivePath", () => {
  it("marks a section active on its sub-pages", () => {
    expect(isActivePath("/fr/projects/a/", "/fr/projects/")).toBe(true);
  });

  it("marks home active only on the exact page", () => {
    expect(isActivePath("/fr/projects/", "/fr/", true)).toBe(false);
    expect(isActivePath("/fr", "/fr/", true)).toBe(true);
  });
});

describe("withSearch", () => {
  it("appends a query string with or without its leading question mark", () => {
    expect(withSearch("/en/projects/", "type=academic")).toBe(
      "/en/projects/?type=academic",
    );
    expect(withSearch("/en/projects/", "?type=academic")).toBe(
      "/en/projects/?type=academic",
    );
  });

  it("returns the path alone when the query is empty", () => {
    expect(withSearch("/en/", "")).toBe("/en/");
    expect(withSearch("/en/", "?")).toBe("/en/");
  });
});

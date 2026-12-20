import { describe, expect, it } from "vitest";
import { staggerStyle } from "./motion";

describe("staggerStyle", () => {
  it("sets the --stagger custom property", () => {
    expect(staggerStyle(3)).toEqual({ "--stagger": 3 });
  });
});

import { describe, expect, it } from "vitest";
import { riseIn } from "./motion";

describe("riseIn", () => {
  it("sets the animation classes and the position together", () => {
    expect(riseIn(3)).toEqual({
      className: "stagger motion-safe:animate-rise",
      style: { "--stagger": 3 },
    });
  });

  it("keeps the element's own classes", () => {
    expect(riseIn(0, "mt-3", false, "text-lg").className).toBe(
      "stagger motion-safe:animate-rise mt-3 text-lg",
    );
  });
});

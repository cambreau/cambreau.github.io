import { describe, expect, it } from "vitest";
import { cn } from "./cn";

describe("cn", () => {
  it("lets the last conflicting Tailwind class win", () => {
    expect(cn("px-2 py-1", "px-4")).toBe("py-1 px-4");
  });

  it("resolves conflicts with the custom theme tokens", () => {
    expect(cn("rounded-card", "rounded-xl")).toBe("rounded-xl");
    expect(cn("rounded-full", "rounded-band")).toBe("rounded-band");
    expect(cn("duration-300", "duration-card")).toBe("duration-card");
  });

  it("drops falsy values", () => {
    expect(cn("block", false, undefined, null, "", "mt-2")).toBe("block mt-2");
  });
});

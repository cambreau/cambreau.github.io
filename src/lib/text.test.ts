import { describe, expect, it } from "vitest";
import { formatIndex, getInitials } from "./text";

describe("formatIndex", () => {
  it("pads the position to two digits by default", () => {
    expect(formatIndex(1)).toBe("01");
    expect(formatIndex(12)).toBe("12");
  });

  it("accepts a custom number of digits", () => {
    expect(formatIndex(7, 3)).toBe("007");
  });
});

describe("getInitials", () => {
  it("uses the first and last words", () => {
    expect(getInitials("Marie-Ève Tremblay")).toBe("MT");
    expect(getInitials("Jean de la Fontaine")).toBe("JF");
  });

  it("keeps accented letters and uppercases them", () => {
    expect(getInitials("élodie ouellet")).toBe("ÉO");
  });

  it("handles a single word and an empty name", () => {
    expect(getInitials("  Prince ")).toBe("P");
    expect(getInitials("   ")).toBe("");
  });
});

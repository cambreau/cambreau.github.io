import { describe, expect, it } from "vitest";
import { findImportantUsages } from "./check-no-important.mjs";

describe("findImportantUsages", () => {
  it("detects !important in CSS", () => {
    const usages = findImportantUsages(
      ".a {\n  color: red !important;\n}",
      ".css",
    );
    expect(usages).toEqual([{ line: 2, match: "!important", kind: "css" }]);
  });

  it("detects the Tailwind v3 prefix (!mt-0, md:!mt-0)", () => {
    const usages = findImportantUsages(
      `<div className="p-4 !mt-0 md:!px-2" />`,
      ".tsx",
    );
    expect(usages.map((usage) => usage.match)).toEqual(["!mt-0", "md:!px-2"]);
  });

  it("detects the Tailwind v4 suffix (mt-0!)", () => {
    const usages = findImportantUsages(`cn("bg-red-500!", "p-2")`, ".ts");
    expect(usages.map((usage) => usage.match)).toEqual(["bg-red-500!"]);
  });

  it("ignores logical negation and prose punctuation", () => {
    const source = [
      `if (!isActive) return;`,
      `const title = "Bonjour !";`,
      `const cta = "Let's talk!";`,
      `<div className="mt-0 bg-red-500" />`,
    ].join("\n");
    expect(findImportantUsages(source, ".tsx")).toEqual([]);
  });
});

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

  it.each([
    "[&_svg]:!mt-0",
    "[&[open]]:mt-0!",
    "group-hover/select:!mt-0",
    "data-[open]:mt-0!",
    "md:hover:!-mt-2",
    "w-[calc(100%-2rem)]!",
    "!grid-cols-[[full]_1fr]",
    "p-[theme(spacing[1])]!",
    "!hidden",
    "md:flex!",
  ])("detects %s", (token) => {
    const usages = findImportantUsages(`cn("p-2 ${token}")`, ".ts");
    expect(usages.map((usage) => usage.match)).toEqual([token]);
  });

  it("reports the line of a class inside a multi-line template", () => {
    const source = "const a = `\n  p-2\n  !mt-0 ${b} flex!\n`;";
    expect(findImportantUsages(source, ".ts")).toEqual([
      { line: 3, match: "!mt-0", kind: "tailwind" },
      { line: 3, match: "flex!", kind: "tailwind" },
    ]);
  });

  it("detects a class in a string nested in a template", () => {
    const source = 'const a = `p-2 ${cn("!mt-0")}`;';
    expect(
      findImportantUsages(source, ".ts").map((usage) => usage.match),
    ).toEqual(["!mt-0"]);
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

#!/usr/bin/env node
/**
 * @file Ensures `!important` is never used in the source code.
 *
 * Two forms are forbidden:
 * 1. the CSS `!important` declaration (`.css` files, and inline styles
 *    written in TS/TSX);
 * 2. Tailwind's "important" modifier, which also emits `!important`:
 *    v3 prefix (`!mt-0`, `md:!mt-0`) or v4 suffix (`mt-0!`).
 *
 * To override a class, use `cn()` (`src/lib/cn.ts`), which relies on
 * `tailwind-merge` to resolve conflicts without `!important`.
 *
 * Usage: `node scripts/check-no-important.mjs [directory]` (default: `src`).
 * Exits with code 1 when at least one occurrence is found.
 */

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** File extensions that are scanned. */
const SCANNED_EXTENSIONS = new Set([
  ".css",
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
]);

/** Directories that are never scanned. */
const IGNORED_DIRECTORIES = new Set(["node_modules", ".next", "out", "build"]);

/** CSS `! important` declaration (optional whitespace, case-insensitive). */
const CSS_IMPORTANT_PATTERN = /!\s*important/i;

/** String literal: single quotes, double quotes or template literal. */
const STRING_LITERAL_PATTERN = /(["'`])((?:\\.|(?!\1)[^\\])*)\1/g;

/**
 * Token that looks like a Tailwind class with the important modifier:
 * optional variants (`md:`, `hover:`), a `!` before or after the utility,
 * and at least one dash (`mt-0`, `bg-red-500`) so that punctuation in prose
 * ("Hello!") is not reported.
 */
const TAILWIND_IMPORTANT_PATTERN =
  /^(?:[\w-]+:)*(?:!-?[a-z][\w./[\]%#()-]*-[\w./[\]%#()-]+|-?[a-z][\w./[\]%#()-]*-[\w./[\]%#()-]+!)$/;

/**
 * @typedef {object} ImportantUsage
 * @property {number} line Line number (1-based).
 * @property {string} match Offending snippet.
 * @property {"css" | "tailwind"} kind Kind of occurrence.
 */

/**
 * Finds `!important` usages in a source file's content.
 *
 * @param {string} source File content.
 * @param {string} extension File extension, including the dot (e.g. `.tsx`).
 * @returns {ImportantUsage[]} Occurrences found, in file order.
 */
export function findImportantUsages(source, extension) {
  /** @type {ImportantUsage[]} */
  const usages = [];
  const lines = source.split("\n");

  lines.forEach((lineContent, index) => {
    const line = index + 1;
    const cssMatch = lineContent.match(CSS_IMPORTANT_PATTERN);
    if (cssMatch) {
      usages.push({ line, match: cssMatch[0], kind: "css" });
    }

    if (extension === ".css") return;

    for (const [, , content] of lineContent.matchAll(STRING_LITERAL_PATTERN)) {
      for (const token of content.split(/\s+/)) {
        if (TAILWIND_IMPORTANT_PATTERN.test(token)) {
          usages.push({ line, match: token, kind: "tailwind" });
        }
      }
    }
  });

  return usages;
}

/**
 * Recursively lists the scannable files of a directory.
 *
 * **Accepted impurity:** listing files requires reading the disk.
 *
 * @param {string} directory Directory to start from.
 * @returns {AsyncGenerator<string>} File paths.
 */
async function* walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (!IGNORED_DIRECTORIES.has(entry.name)) yield* walk(fullPath);
    } else if (SCANNED_EXTENSIONS.has(path.extname(entry.name))) {
      yield fullPath;
    }
  }
}

/**
 * CLI entry point: scans the directory and prints every occurrence.
 *
 * **Accepted impurity:** a command line tool has to read files and print its
 * report. The detection itself is pure ({@link findImportantUsages}), so it is
 * tested without touching the disk.
 *
 * @param {string} root Directory to scan.
 * @returns {Promise<number>} Process exit code.
 */
async function main(root) {
  let total = 0;
  for await (const file of walk(root)) {
    const source = await readFile(file, "utf8");
    for (const usage of findImportantUsages(source, path.extname(file))) {
      total += 1;
      const label =
        usage.kind === "css" ? "!important" : 'Tailwind "!" modifier';
      console.error(
        `${path.relative(process.cwd(), file)}:${usage.line}  ${label}  → ${usage.match}`,
      );
    }
  }

  if (total > 0) {
    console.error(
      `\n✖ ${total} forbidden !important usage(s). Use cn() to override a class.`,
    );
    return 1;
  }
  console.log("✓ No !important found.");
  return 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = await main(process.argv[2] ?? "src");
}

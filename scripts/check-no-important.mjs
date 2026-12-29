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
import ts from "typescript";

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

/**
 * Directories holding displayed text rather than classes. Dashless utilities
 * are ordinary words there ("100% static!"), so they are not reported.
 */
const PROSE_DIRECTORIES = ["src/i18n/dictionaries", "src/content"];

/** CSS `! important` declaration (optional whitespace, case-insensitive). */
const CSS_IMPORTANT_PATTERN = /!\s*important/i;

/**
 * Utilities without a dash that are also checked. They are listed explicitly
 * so that punctuation in prose ("Hello!") is not reported.
 */
const DASHLESS_UTILITIES = [
  "absolute",
  "antialiased",
  "block",
  "blur",
  "border",
  "capitalize",
  "collapse",
  "container",
  "contents",
  "fixed",
  "flex",
  "grayscale",
  "grid",
  "grow",
  "hidden",
  "inline",
  "invert",
  "invisible",
  "isolate",
  "italic",
  "lowercase",
  "outline",
  "overline",
  "relative",
  "resize",
  "ring",
  "rounded",
  "shadow",
  "shrink",
  "static",
  "sticky",
  "table",
  "transform",
  "transition",
  "truncate",
  "underline",
  "uppercase",
  "visible",
].join("|");

/**
 * Tailwind variants before a utility: named (`md:`, `group-hover/select:`),
 * with an argument (`data-[open]:`) or arbitrary (`[&_svg]:`).
 */
const VARIANTS = String.raw`(?:(?:[\w@*/-]|\[(?:[^[\]]|\[[^[\]]*\])*\]|\([^()]*\))+:)*`;

/**
 * Character of a utility, or a whole arbitrary value (`[10px]`), which may
 * contain one level of nested brackets (`[[full]_1fr]`).
 */
const UTILITY_PART = String.raw`(?:[\w./%#()-]|\[(?:[^[\]]|\[[^[\]]*\])*\])`;

/** Utility name with a dash (`mt-0`, `-mt-2`). */
const DASHED_UTILITY = `-?[a-z]${UTILITY_PART}*-${UTILITY_PART}+`;

/**
 * Builds the pattern of a Tailwind class with the important modifier:
 * optional variants, then a `!` before or after the utility.
 *
 * @param {string} utility Pattern source of the utility names to match.
 * @returns {RegExp} Pattern matching a whole token.
 */
function buildImportantPattern(utility) {
  return new RegExp(`^${VARIANTS}(?:!(?:${utility})|(?:${utility})!)$`);
}

/** Important modifier on any known utility, for files containing classes. */
const CLASS_IMPORTANT_PATTERN = buildImportantPattern(
  `${DASHED_UTILITY}|${DASHLESS_UTILITIES}`,
);

/** Important modifier on dashed utilities only, for displayed text. */
const PROSE_IMPORTANT_PATTERN = buildImportantPattern(DASHED_UTILITY);

/**
 * @typedef {object} ImportantUsage
 * @property {number} line Line number (1-based).
 * @property {string} match Offending snippet.
 * @property {"css" | "tailwind"} kind Kind of occurrence.
 */

/**
 * Lists the string literals of a script, template literals and JSX
 * attributes included. Relies on the TypeScript parser, so strings spanning
 * several lines are read and comments are skipped.
 *
 * @param {string} source File content.
 * @param {string} extension File extension, including the dot.
 * @returns {{ text: string, start: number }[]} Raw text and offset of each literal.
 */
function listStringLiterals(source, extension) {
  /** @type {{ text: string, start: number }[]} */
  const literals = [];
  const file = ts.createSourceFile(
    `source${extension}`,
    source,
    ts.ScriptTarget.Latest,
  );

  /** @param {ts.Node} node Node to visit, with its descendants. */
  const visit = (node) => {
    if (ts.isStringLiteralLike(node) || ts.isTemplateLiteralToken(node)) {
      const start = node.getStart(file);
      // Drop the delimiters: quotes, backticks, `${` and `}`.
      const text = source
        .slice(start, node.end)
        .replace(/^["'`}]/, " ")
        .replace(/(?:\$\{|["'`])$/, "");
      literals.push({ text, start });
    }
    ts.forEachChild(node, visit);
  };
  visit(file);

  return literals;
}

/**
 * Tells whether a file holds displayed text (dictionaries, content).
 *
 * @param {string} file File path, relative to the project root.
 * @returns {boolean} True inside one of the prose directories.
 */
export function isProseFile(file) {
  const normalized = path.normalize(file).split(path.sep).join("/");
  return PROSE_DIRECTORIES.some((directory) =>
    normalized.startsWith(`${directory}/`),
  );
}

/**
 * Finds `!important` usages in a source file's content.
 *
 * @param {string} source File content.
 * @param {string} extension File extension, including the dot (e.g. `.tsx`).
 * @param {boolean} [isProse] Whether the file holds displayed text, where
 *   dashless utilities are not reported.
 * @returns {ImportantUsage[]} Occurrences found, in file order.
 */
export function findImportantUsages(source, extension, isProse = false) {
  /** @type {ImportantUsage[]} */
  const usages = [];

  source.split("\n").forEach((lineContent, index) => {
    const cssMatch = lineContent.match(CSS_IMPORTANT_PATTERN);
    if (cssMatch) {
      usages.push({ line: index + 1, match: cssMatch[0], kind: "css" });
    }
  });

  if (extension === ".css") return usages;

  const pattern = isProse ? PROSE_IMPORTANT_PATTERN : CLASS_IMPORTANT_PATTERN;
  for (const { text, start } of listStringLiterals(source, extension)) {
    for (const { 0: token, index } of text.matchAll(/\S+/g)) {
      if (pattern.test(token)) {
        const line = source.slice(0, start + index).split("\n").length;
        usages.push({ line, match: token, kind: "tailwind" });
      }
    }
  }

  return usages.sort((a, b) => a.line - b.line);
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
    const isProse = isProseFile(path.relative(process.cwd(), file));
    for (const usage of findImportantUsages(
      source,
      path.extname(file),
      isProse,
    )) {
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

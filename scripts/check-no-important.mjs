#!/usr/bin/env node
/**
 * @file Vérifie qu'aucun `!important` n'est utilisé dans le code source.
 *
 * Deux formes sont interdites :
 * 1. la déclaration CSS `!important` (fichiers `.css`, mais aussi styles
 *    inline écrits dans du TS/TSX) ;
 * 2. le modificateur « important » de Tailwind, qui génère lui aussi
 *    `!important` : préfixe v3 (`!mt-0`, `md:!mt-0`) ou suffixe v4 (`mt-0!`).
 *
 * Pour surcharger une classe, utiliser `cn()` (`src/lib/cn.ts`), qui s'appuie
 * sur `tailwind-merge` pour résoudre les conflits sans `!important`.
 *
 * Usage : `node scripts/check-no-important.mjs [dossier]` (défaut : `src`).
 * Code de sortie 1 si au moins une occurrence est trouvée.
 */

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** Extensions des fichiers analysés. */
const SCANNED_EXTENSIONS = new Set([
  ".css",
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
]);

/** Dossiers jamais analysés. */
const IGNORED_DIRECTORIES = new Set(["node_modules", ".next", "out", "build"]);

/** Déclaration CSS `! important` (espaces optionnels, insensible à la casse). */
const CSS_IMPORTANT_PATTERN = /!\s*important/i;

/** Littéral de chaîne : guillemets simples, doubles ou gabarit. */
const STRING_LITERAL_PATTERN = /(["'`])((?:\\.|(?!\1)[^\\])*)\1/g;

/**
 * Jeton ressemblant à une classe Tailwind avec le modificateur important :
 * variantes optionnelles (`md:`, `hover:`), `!` en tête de l'utilitaire ou à
 * la fin, et au moins un tiret (`mt-0`, `bg-red-500`) pour éviter de signaler
 * de la ponctuation dans du texte (« Bonjour ! »).
 */
const TAILWIND_IMPORTANT_PATTERN =
  /^(?:[\w-]+:)*(?:!-?[a-z][\w./[\]%#()-]*-[\w./[\]%#()-]+|-?[a-z][\w./[\]%#()-]*-[\w./[\]%#()-]+!)$/;

/**
 * @typedef {object} ImportantUsage
 * @property {number} line Numéro de ligne (base 1).
 * @property {string} match Extrait fautif.
 * @property {"css" | "tailwind"} kind Type d'occurrence.
 */

/**
 * Recherche les usages de `!important` dans un contenu source.
 *
 * @param {string} source Contenu du fichier.
 * @param {string} extension Extension du fichier, point compris (ex. `.tsx`).
 * @returns {ImportantUsage[]} Occurrences trouvées, dans l'ordre du fichier.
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
 * Liste récursivement les fichiers analysables d'un dossier.
 *
 * @param {string} directory Dossier de départ.
 * @returns {AsyncGenerator<string>} Chemins absolus des fichiers.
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
 * Point d'entrée CLI : analyse le dossier et affiche les occurrences.
 *
 * @param {string} root Dossier à analyser.
 * @returns {Promise<number>} Code de sortie du processus.
 */
async function main(root) {
  let total = 0;
  for await (const file of walk(root)) {
    const source = await readFile(file, "utf8");
    for (const usage of findImportantUsages(source, path.extname(file))) {
      total += 1;
      const label =
        usage.kind === "css" ? "!important" : "modificateur Tailwind « ! »";
      console.error(
        `${path.relative(process.cwd(), file)}:${usage.line}  ${label}  → ${usage.match}`,
      );
    }
  }

  if (total > 0) {
    console.error(
      `\n✖ ${total} usage(s) de !important interdit(s). Utiliser cn() pour surcharger une classe.`,
    );
    return 1;
  }
  console.log("✓ Aucun !important trouvé.");
  return 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = await main(process.argv[2] ?? "src");
}

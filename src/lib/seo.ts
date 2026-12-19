/**
 * @file Helpers for SEO metadata.
 */

import {
  defaultLocale,
  intlLocales,
  locales,
  type Locale,
} from "@/i18n/config";

/** Alternate URLs of a page, in the shape of Next.js `metadata.alternates`. */
export type PageAlternates = {
  /** Canonical path of the page in the current locale. */
  canonical: string;
  /** Path of the page in every locale, plus `x-default` (`hreflang`). */
  languages: Record<string, string>;
};

/**
 * Builds the canonical URL and the `hreflang` alternates of a page that
 * exists in every locale. Paths are relative: Next.js resolves them with
 * `metadataBase`.
 *
 * @param pathFor Returns the path of the page for a locale (e.g. `routes.projects`).
 * @param locale Locale of the current page.
 * @returns The canonical path and the alternates, `x-default` pointing to
 * the default locale.
 *
 * @example
 * buildAlternates(routes.projects, "en");
 * // { canonical: "/en/projects/", languages: { "fr-CA": "/fr/projects/", "en-CA": "/en/projects/", "x-default": "/fr/projects/" } }
 */
export function buildAlternates(
  pathFor: (locale: Locale) => string,
  locale: Locale,
): PageAlternates {
  const languages: Record<string, string> = {};
  for (const target of locales) {
    languages[intlLocales[target]] = pathFor(target);
  }
  languages["x-default"] = pathFor(defaultLocale);
  return { canonical: pathFor(locale), languages };
}

/**
 * Converts a locale to the Open Graph format (`fr_CA`).
 *
 * @param locale Locale to convert.
 * @returns The Open Graph locale.
 */
export function toOpenGraphLocale(locale: Locale): string {
  return intlLocales[locale].replace("-", "_");
}

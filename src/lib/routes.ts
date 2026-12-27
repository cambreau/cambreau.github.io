/**
 * @file Builders for the site's internal URLs.
 *
 * Centralizing paths prevents broken links when a route changes. Every URL
 * ends with `/` (`trailingSlash` option in `next.config.ts`).
 */

import { isLocale, type Locale } from "@/i18n/config";

/** Paths of the site's pages for a given locale. */
export const routes = {
  /**
   * Home page.
   * @param locale Page locale.
   * @returns Path, e.g. `/fr/`.
   */
  home: (locale: Locale) => `/${locale}/`,
  /**
   * Project list.
   * @param locale Page locale.
   * @returns Path, e.g. `/fr/projects/`.
   */
  projects: (locale: Locale) => `/${locale}/projects/`,
  /**
   * Project details.
   * @param locale Page locale.
   * @param slug Project identifier.
   * @returns Path, e.g. `/fr/projects/my-project/`.
   */
  project: (locale: Locale, slug: string) => `/${locale}/projects/${slug}/`,
  /**
   * Recommendation list.
   * @param locale Page locale.
   * @returns Path, e.g. `/fr/recommendations/`.
   */
  recommendations: (locale: Locale) => `/${locale}/recommendations/`,
} as const;

/**
 * Swaps the locale of a path to get the same page in another language.
 * When the path does not start with a locale, returns the target locale's
 * home page. The result always ends with `/`.
 *
 * @param pathname Current path (e.g. `/fr/projects/`).
 * @param target Target locale.
 * @returns The equivalent path in `target` (e.g. `/en/projects/`).
 *
 * @example
 * switchLocalePath("/fr/projects/my-project/", "en"); // "/en/projects/my-project/"
 * switchLocalePath("/", "en"); // "/en/"
 */
export function switchLocalePath(pathname: string, target: Locale): string {
  const [, first = "", ...rest] = pathname.split("/");
  if (!isLocale(first)) return routes.home(target);
  const path = ["", target, ...rest].join("/");
  return path.endsWith("/") ? path : `${path}/`;
}

/**
 * Tells whether a navigation link targets the current page, to set
 * `aria-current="page"`. With `exact`, only an identical path matches;
 * otherwise a section also matches its sub-pages.
 *
 * @param pathname Current path.
 * @param href Link path.
 * @param exact Require strict equality.
 * @returns `true` when the link targets the current page (or section).
 */
export function isActivePath(
  pathname: string,
  href: string,
  exact = false,
): boolean {
  /**
   * Adds the trailing slash when missing, so both paths compare equal.
   *
   * @param path Path to normalize.
   * @returns The path, always ending with `/`.
   */
  const normalize = (path: string) => (path.endsWith("/") ? path : `${path}/`);
  const current = normalize(pathname);
  const target = normalize(href);
  return exact ? current === target : current.startsWith(target);
}

/**
 * Appends a query string to a path, so a link keeps the current filters.
 *
 * @param path - Path without a query string (e.g. `/en/projects/`).
 * @param search - Query string, with or without its leading `?`; may be empty.
 * @returns The path followed by `?query`, or the path alone when the query is empty.
 */
export function withSearch(path: string, search: string): string {
  const query = search.startsWith("?") ? search.slice(1) : search;
  return query ? `${path}?${query}` : path;
}

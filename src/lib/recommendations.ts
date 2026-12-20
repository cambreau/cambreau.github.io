/**
 * @file Pure helpers for LinkedIn recommendations.
 */

import type { Locale } from "@/i18n/config";
import type { Recommendation } from "@/types/recommendation";

/**
 * Sorts recommendations from most recent to oldest. Does not mutate the
 * input.
 *
 * @param recommendations Recommendations to sort.
 * @returns A new sorted array.
 */
export function sortRecommendations(
  recommendations: readonly Recommendation[],
): Recommendation[] {
  return [...recommendations].sort((a, b) => b.date.localeCompare(a.date));
}

/** A preview of a list: the items to show and how many are left out. */
export type ListPreview<T> = {
  /** Items to display, in their original order. */
  shown: T[];
  /** Number of items left out of the preview (0 when everything fits). */
  remaining: number;
};

/**
 * Keeps the first `limit` items of a list for a preview (e.g. the home
 * page) and counts the others, so a "See more" link is only offered when
 * something is actually hidden.
 *
 * @param items Items to preview, already sorted.
 * @param limit Maximum number of items to show (negative values count as 0).
 * @returns The shown items and the number of remaining ones.
 */
export function previewList<T>(
  items: readonly T[],
  limit: number,
): ListPreview<T> {
  const count = Math.max(0, limit);
  return {
    shown: items.slice(0, count),
    remaining: Math.max(0, items.length - count),
  };
}

/**
 * Tells whether a recommendation is shown as a translation in a locale,
 * i.e. its original text was written in another language.
 *
 * @param recommendation Recommendation to check.
 * @param locale Display locale.
 * @returns `true` when the displayed text is a translation.
 */
export function isTranslated(
  recommendation: Recommendation,
  locale: Locale,
): boolean {
  return recommendation.originalLanguage !== locale;
}

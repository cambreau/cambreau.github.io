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

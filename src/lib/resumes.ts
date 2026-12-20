/**
 * @file Helpers for the résumé files offered in the contact section.
 */

import type { Locale } from "@/i18n/config";
import type { ResumeFile } from "@/types/profile";

/**
 * Orders résumés so the one in the current language comes first, keeping the
 * original order for the others. Does not mutate the input.
 *
 * @param resumes Résumés to order.
 * @param locale Current interface language.
 * @returns A new array, current-language résumé first.
 *
 * @example
 * orderResumesByLocale([{ language: "fr", … }, { language: "en", … }], "en");
 * // → [{ language: "en", … }, { language: "fr", … }]
 */
export function orderResumesByLocale(
  resumes: readonly ResumeFile[],
  locale: Locale,
): ResumeFile[] {
  return [
    ...resumes.filter((resume) => resume.language === locale),
    ...resumes.filter((resume) => resume.language !== locale),
  ];
}

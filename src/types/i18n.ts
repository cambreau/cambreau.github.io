import type { Locale } from "@/i18n/config";

/**
 * A value translated into every supported locale.
 *
 * Used for **content** (projects, recommendations); interface copy lives in
 * the dictionaries (`src/i18n/dictionaries`).
 *
 * @typeParam T Type of the translated value (usually `string` or `string[]`).
 *
 * @example
 * const title: Localized<string> = { fr: "Refonte du site", en: "Website redesign" };
 */
export type Localized<T> = Record<Locale, T>;

/**
 * Plural forms of a message, selected with `Intl.PluralRules`.
 * The `{count}` placeholder is replaced with the number.
 *
 * @example
 * const forms: PluralForms = {
 *   zero: "No project",
 *   one: "{count} project",
 *   other: "{count} projects",
 * };
 */
export type PluralForms = {
  /** Dedicated message when the number is exactly 0. */
  zero?: string;
  /** Singular form (in French it also covers 0 and 1). */
  one: string;
  /** Plural form. */
  other: string;
};

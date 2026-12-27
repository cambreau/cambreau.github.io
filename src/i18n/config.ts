/**
 * @file Locale configuration.
 *
 * Single source of truth for the supported languages: routes
 * (`app/[locale]`), dictionaries and the language switcher derive from it.
 */

/** Supported locales, in the order shown by the language switcher. */
export const locales = ["fr", "en"] as const;

/** A supported locale code (URL segment `/fr`, `/en`). */
export type Locale = (typeof locales)[number];

/** Locale used when none of the browser's languages is supported. */
export const defaultLocale: Locale = "fr";

/**
 * BCP 47 tag passed to the `Intl` APIs (dates, plural rules) for each
 * locale. The Canadian variants produce the formats expected in Québec.
 */
export const intlLocales: Record<Locale, string> = {
  fr: "fr-CA",
  en: "en-CA",
};

/**
 * Name of each locale **in that locale** ("Français", "English"), shown in
 * the language switcher so it is understood by people who cannot read the
 * current language.
 */
export const localeNames: Record<Locale, string> = {
  fr: "Français",
  en: "English",
};

/**
 * Accessible label of the link leading to each locale, written in the
 * target language (read with `lang` set to that locale).
 */
export const localeSwitchLabels: Record<Locale, string> = {
  fr: "Lire cette page en français",
  en: "Read this page in English",
};

/**
 * Type guard telling whether a string is a supported locale.
 *
 * @param value Value to test, typically the `[locale]` URL segment.
 * @returns `true` when `value` is a {@link Locale}.
 *
 * @example
 * isLocale("fr"); // true
 * isLocale("de"); // false
 */
export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Picks the best supported locale from the browser preferences
 * (`navigator.languages`). Only the primary language subtag is compared
 * (`fr-CA` → `fr`).
 *
 * @param preferred Preferred languages, most preferred first.
 * @returns The first supported locale, otherwise {@link defaultLocale}.
 *
 * @example
 * matchLocale(["en-US", "fr"]); // "en"
 * matchLocale(["de-DE"]); // "fr"
 */
export function matchLocale(preferred: readonly string[]): Locale {
  for (const tag of preferred) {
    const language = tag.toLowerCase().split("-")[0] ?? "";
    if (isLocale(language)) return language;
  }
  return defaultLocale;
}

/**
 * `lang` attribute of a passage on a page that shows every language at once
 * (language choice, global 404). Those pages are declared in
 * {@link defaultLocale}, so only the other languages need to be marked.
 *
 * @param locale Language of the passage.
 * @returns The locale, or `undefined` when it is already the page language.
 *
 * @example
 * <p lang={foreignLang("en")}>Page not found</p>
 */
export function foreignLang(locale: Locale): Locale | undefined {
  return locale === defaultLocale ? undefined : locale;
}

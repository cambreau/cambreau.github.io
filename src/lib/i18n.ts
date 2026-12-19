/**
 * @file Shared translation helpers (server and client).
 *
 * Pure functions with no React or Next.js dependency, so they can be used
 * anywhere and unit tested.
 */

import { intlLocales, type Locale } from "@/i18n/config";
import type { Localized, PluralForms } from "@/types/i18n";

/**
 * Returns a translated value in the requested locale.
 *
 * @param value Translated content.
 * @param locale Display locale.
 * @returns The value for `locale`.
 *
 * @example
 * localize({ fr: "Bonjour", en: "Hello" }, "en"); // "Hello"
 */
export function localize<T>(value: Localized<T>, locale: Locale): T {
  return value[locale];
}

/**
 * Replaces the `{name}` placeholders of a message with values.
 * Placeholders without a matching value are left untouched.
 *
 * @param template Message containing `{name}` placeholders.
 * @param values Values to insert, keyed by placeholder name.
 * @returns The message with the values inserted.
 *
 * @example
 * interpolate("Hello {name}", { name: "Camille" }); // "Hello Camille"
 */
export function interpolate(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (placeholder, key: string) =>
    key in values ? String(values[key]) : placeholder,
  );
}

/**
 * Picks the plural form matching a number and inserts that number.
 * Relies on `Intl.PluralRules` to follow each language's rules (in French,
 * 0 and 1 are singular).
 *
 * @param locale Display locale.
 * @param count Number to display.
 * @param forms Plural forms of the message (`{count}` placeholder).
 * @returns The inflected message.
 *
 * @example
 * const forms = { zero: "No project", one: "{count} project", other: "{count} projects" };
 * pluralize("en", 0, forms); // "No project"
 * pluralize("en", 1, forms); // "1 project"
 * pluralize("en", 3, forms); // "3 projects"
 */
export function pluralize(
  locale: Locale,
  count: number,
  forms: PluralForms,
): string {
  if (count === 0 && forms.zero !== undefined) {
    return interpolate(forms.zero, { count });
  }
  const category = new Intl.PluralRules(intlLocales[locale]).select(count);
  const template = category === "one" ? forms.one : forms.other;
  return interpolate(template, { count });
}

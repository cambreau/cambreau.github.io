/**
 * @file Access to the interface dictionaries.
 *
 * Dictionaries are small: they are imported statically so they can be read
 * synchronously on both the server and the client.
 */

import type { Locale } from "@/i18n/config";
import { en } from "./en";
import { fr, type Dictionary } from "./fr";

export type { Dictionary };

/** Dictionary of each supported locale. */
const dictionaries: Record<Locale, Dictionary> = { fr, en };

/**
 * Returns the interface copy in the requested locale.
 *
 * @param locale Display locale.
 * @returns The dictionary of `locale`.
 *
 * @example
 * const dict = getDictionary("en");
 * dict.nav.projects; // "Projects"
 */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

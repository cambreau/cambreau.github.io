import type { Locale } from "@/i18n/config";
import type { Localized } from "@/types/i18n";

/**
 * A recommendation received on LinkedIn.
 *
 * LinkedIn has no public API to read recommendations: they are copied by
 * hand from the profile, along with a link to the author's LinkedIn profile.
 */
export type Recommendation = {
  /** Unique identifier (kebab-case), used as the React key. */
  id: string;
  /** Author's full name. */
  author: string;
  /** Author's position at the time of the recommendation. */
  authorTitle: Localized<string>;
  /** Author's company. */
  company?: string;
  /** Relationship with the author (e.g. "Direct manager"). */
  relation: Localized<string>;
  /** Recommendation date as ISO `YYYY-MM-DD`. */
  date: string;
  /**
   * Recommendation text, one item per paragraph: the original text in its
   * language and a translation in the other one.
   */
  text: Localized<string[]>;
  /** Language of the original text, used to flag the translated version. */
  originalLanguage: Locale;
  /** URL of the author's LinkedIn profile. */
  linkedinUrl: string;
};

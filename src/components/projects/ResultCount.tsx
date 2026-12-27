import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { pluralize } from "@/lib/i18n";

/** Props of {@link ResultCount}. */
export type ResultCountProps = {
  /** Number of projects shown. */
  count: number;
  /** Display locale. */
  locale: Locale;
  /** Translated plural forms (`dictionary.projects.results`). */
  forms: Dictionary["projects"]["results"];
  /** Announce changes to screen readers (default `false`). */
  live?: boolean;
};

/**
 * Number of projects in the list, optionally as a `role="status"` region.
 *
 * @param props See {@link ResultCountProps}.
 * @returns A `<p>` with the pluralized count.
 */
export function ResultCount({
  count,
  locale,
  forms,
  live = false,
}: ResultCountProps) {
  return (
    <p role={live ? "status" : undefined} className="mb-6 pill">
      {pluralize(locale, count, forms)}
    </p>
  );
}

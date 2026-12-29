/**
 * @file Date formatting, localized with the `Intl` API.
 */

import { intlLocales, type Locale } from "@/i18n/config";

/**
 * Converts a partial ISO date (`YYYY`, `YYYY-MM` or `YYYY-MM-DD`) into a UTC
 * `Date`. Missing parts default to 1 (January, first day of the month).
 *
 * @param iso ISO date.
 * @returns The matching date at UTC midnight.
 * @throws {RangeError} When the string is not a valid ISO date, or is a day
 * that does not exist (`2025-13`, `2025-02-31`).
 */
export function parseIsoDate(iso: string): Date {
  const match = /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?$/.exec(iso);
  if (!match) throw new RangeError(`Invalid ISO date: "${iso}"`);
  const [, year, month = "01", day = "01"] = match;
  const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
  // `Date.UTC` rolls impossible dates over (month 13 → next January).
  if (date.toISOString().slice(0, 10) !== `${year}-${month}-${day}`) {
    throw new RangeError(`Invalid ISO date: "${iso}"`);
  }
  return date;
}

/**
 * Formats a date as "month year" (e.g. "mars 2025", "March 2025").
 *
 * @param iso ISO date.
 * @param locale Display locale.
 * @returns The human-readable date.
 */
export function formatMonthYear(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(intlLocales[locale], {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(parseIsoDate(iso));
}

/**
 * Formats a full date (e.g. "12 mars 2025", "March 12, 2025").
 *
 * @param iso ISO date.
 * @param locale Display locale.
 * @returns The human-readable date.
 */
export function formatFullDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(intlLocales[locale], {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(parseIsoDate(iso));
}

/**
 * Formats a "start – end" period. Without an end date, shows `presentLabel`
 * ("present"). When both dates fall in the same month, shows a single date.
 *
 * @param start ISO start date.
 * @param end ISO end date, omitted while ongoing.
 * @param locale Display locale.
 * @param presentLabel Label of an ongoing period.
 * @returns The human-readable period, e.g. "March 2025 – present".
 */
export function formatDateRange(
  start: string,
  end: string | undefined,
  locale: Locale,
  presentLabel: string,
): string {
  const from = formatMonthYear(start, locale);
  if (end === undefined) return `${from} – ${presentLabel}`;
  const to = formatMonthYear(end, locale);
  return from === to ? from : `${from} – ${to}`;
}

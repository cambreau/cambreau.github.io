/**
 * @file Server-side locale helpers for routes under `app/[locale]`.
 */

import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";

/**
 * Reads and validates the `locale` route param of a page or layout.
 * Renders the 404 page when the segment is not a supported locale.
 *
 * **Accepted impurity:** `notFound()` throws to interrupt the render instead
 * of returning a value. This is how Next.js shows a 404, and doing it here
 * saves every page from handling an invalid locale. The check itself is pure
 * ({@link isLocale}).
 *
 * @param params The `params` promise received by the page or layout.
 * @returns The validated locale.
 *
 * @example
 * export default async function Page({ params }: PageProps<"/[locale]">) {
 *   const locale = await resolveLocale(params);
 * }
 */
export async function resolveLocale(
  params: Promise<{ locale: string }>,
): Promise<Locale> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale;
}

import type { Metadata } from "next";
import { locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/i18n/server";
import { geistSans } from "../fonts";
import "../globals.css";

/** Only the supported locales exist: any other segment is a 404. */
export const dynamicParams = false;

/**
 * Pre-renders one version of the site per locale (`/fr/…`, `/en/…`).
 *
 * @returns The `locale` param of every supported locale.
 */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/**
 * Default metadata of every page of a locale: title template and
 * description, translated.
 *
 * @param props.params Route params containing the locale.
 * @returns The locale's default metadata.
 */
export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { meta } = getDictionary(await resolveLocale(params));
  return {
    title: { template: meta.titleTemplate, default: meta.defaultTitle },
    description: meta.description,
  };
}

/**
 * Root layout of a locale. Sets `<html lang>` to the page language so screen
 * readers use the right pronunciation.
 *
 * @param props.children The page.
 * @param props.params Route params containing the locale.
 */
export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const locale = await resolveLocale(params);

  return (
    <html lang={locale} className={geistSans.variable}>
      <body>{children}</body>
    </html>
  );
}

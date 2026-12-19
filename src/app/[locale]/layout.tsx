import type { Metadata } from "next";
import { locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/i18n/server";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/ui/SkipLink";
import { profile } from "@/content/profile";
import { geistSans } from "../fonts";
import "../globals.css";

/** `id` of the `<main>` element, target of the skip link. */
const MAIN_CONTENT_ID = "main-content";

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
 * readers use the right pronunciation, and renders the page skeleton: skip
 * link, header, `<main>` and footer.
 *
 * `<main>` has `tabIndex={-1}` so the skip link moves keyboard focus into it.
 *
 * @param props.children The page.
 * @param props.params Route params containing the locale.
 */
export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const locale = await resolveLocale(params);
  const dictionary = getDictionary(locale);

  return (
    <html lang={locale} className={geistSans.variable}>
      <body className="flex flex-col">
        <SkipLink targetId={MAIN_CONTENT_ID} label={dictionary.skipLink} />
        <Header
          locale={locale}
          dictionary={dictionary}
          siteName={profile.name}
        />
        <main id={MAIN_CONTENT_ID} tabIndex={-1} className="flex-1">
          {children}
        </main>
        <Footer
          dictionary={dictionary}
          siteName={profile.name}
          socialLinks={profile.socialLinks}
        />
      </body>
    </html>
  );
}

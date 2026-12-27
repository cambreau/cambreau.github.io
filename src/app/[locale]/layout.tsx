import type { Metadata } from "next";
import { locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/i18n/server";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PointerSpotlight } from "@/components/ui/PointerSpotlight";
import { SkipLink } from "@/components/ui/SkipLink";
import { siteUrl } from "@/config/site";
import { profile } from "@/content/profile";
import { toOpenGraphLocale } from "@/lib/seo";
import { fontVariables } from "../fonts";
import "../globals.css";

/** `id` of the `<main>` element, target of the skip link. */
const MAIN_CONTENT_ID = "main-content";

/**
 * Copyright year: read once, when the static site is built.
 *
 * **Accepted impurity:** the current year can only come from the clock. It is
 * read here and passed as a prop, so `Footer` stays pure.
 */
const BUILD_YEAR = new Date().getFullYear();

/** Only the supported locales exist: any other segment is a 404. */
export const dynamicParams = false;

/**
 * Pre-renders one version of the site per locale (`/fr/…`, `/en/…`).
 *
 * @returns The `locale` param of every supported locale.
 */
export function generateStaticParams(): { locale: Locale }[] {
  return locales.map((locale) => ({ locale }));
}

/**
 * Default metadata of every page of a locale: base URL, translated title
 * template and description, Open Graph defaults.
 *
 * @param props.params Route params containing the locale.
 * @returns The locale's default metadata.
 */
export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { meta } = getDictionary(locale);
  return {
    metadataBase: new URL(siteUrl),
    title: { template: meta.titleTemplate, default: meta.defaultTitle },
    description: meta.description,
    openGraph: {
      type: "website",
      siteName: profile.name,
      locale: toOpenGraphLocale(locale),
    },
  };
}

/**
 * Root layout of a locale. Sets `<html lang>` to the page language so screen
 * readers use the right pronunciation, and renders the page skeleton: skip
 * link, header, `<main>` and footer, plus the pointer listener of the
 * spotlight effect.
 *
 * `<main>` has `tabIndex={-1}` so the skip link moves keyboard focus into it.
 *
 * @param props.children The page.
 * @param props.params Route params containing the locale.
 * @returns The `<html>` document wrapping every page of the locale.
 */
export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const locale = await resolveLocale(params);
  const dictionary = getDictionary(locale);

  return (
    <html lang={locale} className={fontVariables}>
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
          topTargetId={MAIN_CONTENT_ID}
          year={BUILD_YEAR}
        />
        <PointerSpotlight />
      </body>
    </html>
  );
}

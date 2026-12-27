import type { Metadata } from "next";
import { LocaleLinks } from "@/components/i18n/LocaleLinks";
import { defaultLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { fontVariables } from "./fonts";
import "./globals.css";

/** Metadata of the global 404 page. */
export const metadata: Metadata = {
  title: locales
    .map((locale) => getDictionary(locale).notFound.title)
    .join(" / "),
};

/**
 * Global 404 page, used for any URL that matches no route.
 *
 * The site has several root layouts (`app/[locale]` and the language choice
 * page), so this page renders its own `<html>` and `<body>`. The visitor's
 * language is unknown here: the message is shown in every language, each
 * passage marked with its own `lang`.
 *
 * @returns A complete `<html>` document with the 404 message in every language.
 */
export default function GlobalNotFound() {
  return (
    <html lang={defaultLocale} className={fontVariables}>
      <body>
        <main className="mx-auto flex min-h-dvh max-w-xl flex-col justify-center gap-8 p-6">
          {locales.map((locale) => {
            const { notFound } = getDictionary(locale);
            return (
              <section
                key={locale}
                lang={locale === defaultLocale ? undefined : locale}
                aria-labelledby={`not-found-${locale}`}
              >
                {locale === defaultLocale ? (
                  <h1 id={`not-found-${locale}`} className="text-3xl font-bold">
                    {notFound.title}
                  </h1>
                ) : (
                  <h2 id={`not-found-${locale}`} className="text-2xl font-bold">
                    {notFound.title}
                  </h2>
                )}
                <p className="mt-2">{notFound.description}</p>
              </section>
            );
          })}
          <LocaleLinks />
        </main>
      </body>
    </html>
  );
}

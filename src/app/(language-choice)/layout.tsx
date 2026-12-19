import type { Metadata } from "next";
import type { ReactNode } from "react";
import { defaultLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { geistSans } from "../fonts";
import "../globals.css";

const dictionary = getDictionary(defaultLocale);

/** Metadata of the language choice page (`/`). */
export const metadata: Metadata = {
  title: dictionary.meta.defaultTitle,
  description: dictionary.meta.description,
};

/**
 * Root layout of the language choice page (`/`).
 *
 * The rest of the site has its own root layout in `app/[locale]` so that
 * `<html lang>` always matches the page language. This page is bilingual;
 * its main language is the default locale and English passages are marked
 * with `lang="en"`.
 *
 * @param props.children The page.
 */
export default function LanguageChoiceLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang={defaultLocale} className={geistSans.variable}>
      <body>{children}</body>
    </html>
  );
}

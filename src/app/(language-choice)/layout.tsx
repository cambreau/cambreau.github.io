import type { Metadata } from "next";
import type { ReactNode } from "react";
import { defaultLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { fontVariables } from "../fonts";
import "../globals.css";

/** Dictionary of the default locale, used for the page metadata. */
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
 * @returns The `<html>` document in the default locale.
 */
export default function LanguageChoiceLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang={defaultLocale} className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}

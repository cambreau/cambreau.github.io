"use client";

import Link from "next/link";
import { Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  localeNames,
  locales,
  localeSwitchLabels,
  type Locale,
} from "@/i18n/config";
import { switchLocalePath, withSearch } from "@/lib/routes";

/** Props of {@link LanguageSwitcher}. */
export type LanguageSwitcherProps = {
  /** Locale of the current page; it is not listed. */
  currentLocale: Locale;
  /** Translated accessible name of the `<nav>` (`dictionary.languageSwitcher.label`). */
  label: string;
  /** Extra classes for the `<nav>` element. */
  className?: string;
};

/** Props of {@link LanguageSwitcherNav}. */
type LanguageSwitcherNavProps = LanguageSwitcherProps & {
  /** Query string of the current page, kept on the links (may be empty). */
  search: string;
};

/**
 * Markup of the language switcher, shared by the static fallback and the
 * version that reads the query string.
 *
 * **Accepted impurity:** the path comes from the router (`usePathname`), not
 * from props, because the shared layout does not know the current page. The
 * links are built by pure functions ({@link switchLocalePath},
 * {@link withSearch}).
 *
 * @param props See {@link LanguageSwitcherNavProps}.
 * @returns A `<nav>` with one link per other locale.
 */
function LanguageSwitcherNav({
  currentLocale,
  label,
  className,
  search,
}: LanguageSwitcherNavProps) {
  const pathname = usePathname();
  const otherLocales = locales.filter((locale) => locale !== currentLocale);

  return (
    <nav aria-label={label} className={className}>
      <ul className="flex items-center gap-1">
        {otherLocales.map((locale) => (
          <li key={locale}>
            <Link
              href={withSearch(switchLocalePath(pathname, locale), search)}
              lang={locale}
              hrefLang={locale}
              aria-label={localeSwitchLabels[locale]}
              className="inline-flex min-h-11 items-center rounded-full border-2 border-accent px-4 font-mono text-xs font-bold tracking-wider text-accent uppercase hover:bg-tint motion-safe:transition-colors"
            >
              {localeNames[locale]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/**
 * Language switcher that keeps the current query string (e.g. project filters).
 *
 * **Accepted impurity:** the query string comes from the router
 * (`useSearchParams`): a static export only knows it in the browser. It is
 * read here and passed as a prop to {@link LanguageSwitcherNav}.
 *
 * @param props See {@link LanguageSwitcherProps}.
 * @returns The {@link LanguageSwitcherNav} with the current query string.
 */
function LanguageSwitcherWithSearch(props: LanguageSwitcherProps) {
  const searchParams = useSearchParams();
  return <LanguageSwitcherNav {...props} search={searchParams.toString()} />;
}

/**
 * Links to the current page in the other locale(s). Client Component because
 * it reads the current path and query string, so the visitor stays on the
 * same page with the same filters.
 *
 * The query string is only known in the browser with a static export: the
 * `Suspense` fallback renders the same links without it in the HTML.
 *
 * Each link is written in its target language (`lang`, `hrefLang`) and its
 * `aria-label` contains the visible text (WCAG 2.5.3, label in name).
 *
 * @param props See {@link LanguageSwitcherProps}.
 * @returns The language links, inside a `Suspense` boundary.
 */
export function LanguageSwitcher(props: LanguageSwitcherProps) {
  return (
    <Suspense fallback={<LanguageSwitcherNav {...props} search="" />}>
      <LanguageSwitcherWithSearch {...props} />
    </Suspense>
  );
}

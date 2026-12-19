"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  localeNames,
  locales,
  localeSwitchLabels,
  type Locale,
} from "@/i18n/config";
import { switchLocalePath } from "@/lib/routes";

/** Props of {@link LanguageSwitcher}. */
export type LanguageSwitcherProps = {
  /** Locale of the current page; it is not listed. */
  currentLocale: Locale;
  /** Translated accessible name of the `<nav>` (`dictionary.languageSwitcher.label`). */
  label: string;
  /** Extra classes for the `<nav>` element. */
  className?: string;
};

/**
 * Links to the current page in the other locale(s). Client Component because
 * it reads the current path to keep the visitor on the same page.
 *
 * Each link is written in its target language (`lang`, `hrefLang`) and its
 * `aria-label` contains the visible text (WCAG 2.5.3, label in name).
 */
export function LanguageSwitcher({
  currentLocale,
  label,
  className,
}: LanguageSwitcherProps) {
  const pathname = usePathname();
  const otherLocales = locales.filter((locale) => locale !== currentLocale);

  return (
    <nav aria-label={label} className={className}>
      <ul className="flex items-center gap-1">
        {otherLocales.map((locale) => (
          <li key={locale}>
            <Link
              href={switchLocalePath(pathname, locale)}
              lang={locale}
              hrefLang={locale}
              aria-label={localeSwitchLabels[locale]}
              className="inline-flex min-h-11 items-center rounded-md border border-control-border px-3 text-sm font-medium hover:bg-surface"
            >
              {localeNames[locale]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

import Link from "next/link";
import { localeNames, locales, localeSwitchLabels } from "@/i18n/config";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

/** Props of {@link LocaleLinks}. */
export type LocaleLinksProps = {
  /** Extra classes for the list. */
  className?: string;
};

/**
 * List of links to the home page of every supported locale.
 *
 * Used on pages that have no locale of their own (language choice, global
 * 404). Each link is written in its target language and marked with `lang`
 * and `hrefLang` so screen readers pronounce it correctly.
 */
export function LocaleLinks({ className }: LocaleLinksProps) {
  return (
    <ul className={cn("flex flex-wrap gap-4", className)}>
      {locales.map((locale) => (
        <li key={locale}>
          <Link
            href={routes.home(locale)}
            lang={locale}
            hrefLang={locale}
            aria-label={localeSwitchLabels[locale]}
            className="inline-flex min-h-11 items-center rounded-md border border-current px-4 font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
          >
            {localeNames[locale]}
          </Link>
        </li>
      ))}
    </ul>
  );
}

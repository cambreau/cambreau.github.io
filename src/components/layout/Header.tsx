import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { routes } from "@/lib/routes";
import { Container } from "@/components/ui/Container";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MainNav, type NavItem } from "./MainNav";

/** Props of {@link Header}. */
export type HeaderProps = {
  /** Locale of the current page. */
  locale: Locale;
  /** Dictionary of the current locale. */
  dictionary: Dictionary;
  /** Site owner's name, shown as the link to the home page. */
  siteName: string;
};

/**
 * Site banner (`<header>` landmark): owner's name linking to the home page,
 * main navigation and language switcher.
 */
export function Header({ locale, dictionary, siteName }: HeaderProps) {
  const { nav, languageSwitcher } = dictionary;
  const navItems: NavItem[] = [
    { href: routes.home(locale), label: nav.home, exact: true },
    { href: routes.projects(locale), label: nav.projects },
    { href: routes.recommendations(locale), label: nav.recommendations },
  ];

  return (
    <header className="border-b border-border">
      <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3">
        <Link
          href={routes.home(locale)}
          className="inline-flex min-h-11 items-center rounded-md text-lg font-bold"
        >
          {siteName}
        </Link>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <MainNav items={navItems} label={nav.label} />
          <LanguageSwitcher
            currentLocale={locale}
            label={languageSwitcher.label}
          />
        </div>
      </Container>
    </header>
  );
}

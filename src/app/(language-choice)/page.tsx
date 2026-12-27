import { LocaleLinks } from "@/components/i18n/LocaleLinks";
import { LocaleRedirect } from "@/components/i18n/LocaleRedirect";
import { defaultLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

/**
 * Language choice page (`/`).
 *
 * Redirects automatically to the browser language with
 * {@link LocaleRedirect}, and shows links to every language for visitors
 * without JavaScript (or while the redirect happens). Every message is shown
 * in all languages, each passage marked with its own `lang`.
 *
 * @returns The bilingual message, the language links and the redirect.
 */
export default function LanguageChoicePage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col justify-center gap-6 p-6">
      <h1 className="text-3xl font-bold">
        {locales.map((locale, index) => (
          <span
            key={locale}
            lang={locale === defaultLocale ? undefined : locale}
          >
            {index > 0 && " / "}
            {getDictionary(locale).languageChoice.title}
          </span>
        ))}
      </h1>
      <p role="status">
        {locales.map((locale, index) => (
          <span
            key={locale}
            lang={locale === defaultLocale ? undefined : locale}
          >
            {index > 0 && " "}
            {getDictionary(locale).languageChoice.redirecting}
          </span>
        ))}
      </p>
      <LocaleLinks />
      <LocaleRedirect />
    </main>
  );
}

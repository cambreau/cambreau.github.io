"use client";

import { useEffect } from "react";
import { matchLocale } from "@/i18n/config";
import { routes } from "@/lib/routes";

/**
 * Redirects the visitor to the home page matching their browser language.
 *
 * A static export has no server to read the `Accept-Language` header, so the
 * choice happens in the browser with `navigator.languages`. `replace()` is
 * used so the language choice page does not stay in the history (the back
 * button keeps working).
 *
 * Renders nothing: the page around it must show visible links to every
 * language for visitors without JavaScript.
 */
export function LocaleRedirect() {
  useEffect(() => {
    const locale = matchLocale(navigator.languages);
    window.location.replace(routes.home(locale));
  }, []);

  return null;
}

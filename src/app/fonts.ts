/**
 * @file Web fonts, self-hosted at build time by `next/font`.
 *
 * Shared by every root layout so the fonts are declared once. Apply
 * {@link fontVariables} to `<html>` to expose them as CSS variables.
 *
 * Lato matches the typography of the résumé, so the site and the PDF read
 * as one identity.
 */

import { Geist_Mono, Lato } from "next/font/google";

/**
 * Body and heading font (humanist sans-serif, same as the résumé), exposed as
 * the `--font-lato` CSS variable. Lato is not a variable font: only the
 * listed weights are loaded (regular text, bold, black headings).
 */
export const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

/** Monospaced font for small labels (dates, indexes, code motifs), exposed as `--font-geist-mono`. */
export const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

/** Class names that declare every font variable, to put on `<html>`. */
export const fontVariables = [lato.variable, geistMono.variable].join(" ");

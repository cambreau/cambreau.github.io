/**
 * @file Web fonts, self-hosted at build time by `next/font`.
 *
 * Shared by every root layout so the font is declared once.
 */

import { Geist } from "next/font/google";

/** Main sans-serif font, exposed as the `--font-geist-sans` CSS variable. */
export const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

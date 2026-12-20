/**
 * @file Web fonts, self-hosted at build time by `next/font`.
 *
 * Shared by every root layout so the fonts are declared once. Apply
 * {@link fontVariables} to `<html>` to expose them as CSS variables.
 */

import { Fraunces, Geist, Geist_Mono } from "next/font/google";

/** Body font (sans-serif), exposed as the `--font-geist-sans` CSS variable. */
export const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

/** Monospaced font for small labels (dates, indexes), exposed as `--font-geist-mono`. */
export const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

/** Display serif for headings, with italics, exposed as `--font-fraunces`. */
export const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

/** Class names that declare every font variable, to put on `<html>`. */
export const fontVariables = [
  geistSans.variable,
  geistMono.variable,
  fraunces.variable,
].join(" ");

import type { Locale } from "@/i18n/config";
import type { Localized } from "@/types/i18n";

/** A downloadable résumé (PDF) in one language. */
export type ResumeFile = {
  /** Language the résumé is written in. */
  language: Locale;
  /** Path from `public/` (e.g. `/cv/my-resume.pdf`). */
  href: string;
};

/** An external profile (LinkedIn, GitHub…) shown in the footer. */
export type SocialLink = {
  /** Platform name, shown as the link text (proper noun, not translated). */
  label: string;
  /** Profile URL. */
  url: string;
};

/** Owner of the portfolio. */
export type Profile = {
  /** Full name. */
  name: string;
  /** Job title shown under the name. */
  role: Localized<string>;
  /** Short introduction paragraph for the home page. */
  intro: Localized<string>;
  /** Paragraphs of the "About me" section on the home page, in display order. */
  about: Localized<string[]>;
  /** Contact email; when omitted, the contact button links to LinkedIn. */
  email?: string;
  /** LinkedIn profile URL. */
  linkedinUrl: string;
  /** URL of the "Recommendations" section of the LinkedIn profile. */
  linkedinRecommendationsUrl: string;
  /** External profiles listed in the footer. */
  socialLinks: SocialLink[];
  /** Résumés offered in the contact section, one per language. */
  resumes: ResumeFile[];
};

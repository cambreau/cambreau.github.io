import type { Profile } from "@/types/profile";

/**
 * Portfolio owner information.
 *
 * TODO: replace the placeholder values (name, role, intro, LinkedIn URLs).
 */
const linkedinUrl = "https://www.linkedin.com/in/your-profile/";

/** Profile of the portfolio owner, shown in the header, home page and footer. */
export const profile: Profile = {
  name: "Prénom Nom",
  role: {
    fr: "Développeur·se web front-end",
    en: "Front-end web developer",
  },
  intro: {
    fr: "Je conçois des interfaces web accessibles, performantes et soignées, de la maquette jusqu'à la mise en ligne.",
    en: "I build accessible, fast and polished web interfaces, from mockup to launch.",
  },
  linkedinUrl,
  linkedinRecommendationsUrl: `${linkedinUrl}details/recommendations/`,
  socialLinks: [
    { label: "LinkedIn", url: linkedinUrl },
    { label: "GitHub", url: "https://github.com/cambreau" },
  ],
};

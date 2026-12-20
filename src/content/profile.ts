import type { Profile } from "@/types/profile";

/** Public LinkedIn profile of the portfolio owner. */
const linkedinUrl = "https://www.linkedin.com/in/camille-breau/";

/**
 * Profile of the portfolio owner, shown in the header, home page and footer.
 *
 * No email is set on purpose: the contact buttons link to LinkedIn, which
 * keeps the address away from spam bots. Add `email` to switch them to a
 * `mailto:` link.
 */
export const profile: Profile = {
  name: "Camille Breau",
  role: {
    fr: "Développeuse full-stack",
    en: "Full-stack developer",
  },
  intro: {
    fr: "Je conçois des plateformes SaaS sécurisées et j'intègre l'IA au quotidien de mon équipe. Chez OKAM, je crée des applications web complètes avec React, Next.js, TypeScript, PostgreSQL et Supabase pour des clients des milieux éducatif et sportif.",
    en: "I build secure SaaS platforms and bring AI into my team's daily workflow. At OKAM, I create full web applications with React, Next.js, TypeScript, PostgreSQL and Supabase for clients in education and sports.",
  },
  linkedinUrl,
  linkedinRecommendationsUrl: `${linkedinUrl}details/recommendations/`,
  socialLinks: [
    { label: "LinkedIn", url: linkedinUrl },
    { label: "GitHub", url: "https://github.com/cambreau" },
  ],
  resumes: [
    { language: "fr", href: "/cv/camille-breau-cv-fr.pdf" },
    { language: "en", href: "/cv/camille-breau-resume-en.pdf" },
  ],
};

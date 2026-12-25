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
  about: {
    fr: [
      "Après huit ans dans la paie, j'ai choisi de me réorienter vers le développement web. Organisée et curieuse, j'aime apprendre et relever de nouveaux défis. Apprendre une stack que je ne connais pas ne me fait pas peur. Je sais travailler en autonomie, tout en restant ouverte aux conseils de collègues plus expérimentés. J'aime avancer en équipe.",
    ],
    en: [
      "After eight years in payroll, I chose to move into web development. Organized and curious, I love learning and taking on new challenges. Learning a stack I don't know doesn't scare me. I can work independently, and I stay open to advice from more experienced colleagues. I enjoy working as part of a team.",
    ],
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

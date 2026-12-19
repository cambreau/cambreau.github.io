import type { Project } from "@/types/project";

/** Sample professional project. TODO: replace with a real project. */
export const companyWebsiteRedesign: Project = {
  slug: "company-website-redesign",
  type: "professional",
  company: "Entreprise Exemple",
  role: {
    fr: "Développeur·se front-end",
    en: "Front-end developer",
  },
  title: {
    fr: "Refonte du site corporatif",
    en: "Corporate website redesign",
  },
  summary: {
    fr: "Refonte complète d'un site corporatif bilingue, avec un système de composants réutilisables et un audit d'accessibilité.",
    en: "Full redesign of a bilingual corporate website, with a reusable component system and an accessibility audit.",
  },
  description: {
    fr: [
      "Exemple de projet professionnel : remplace ce texte par la description de ton propre projet.",
      "Mise en place d'une bibliothèque de composants, correction des problèmes d'accessibilité relevés par l'audit et amélioration des performances (Core Web Vitals).",
    ],
    en: [
      "Sample professional project: replace this text with the description of your own project.",
      "Built a component library, fixed the accessibility issues found by the audit and improved performance (Core Web Vitals).",
    ],
  },
  technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  startDate: "2024-09",
  featured: true,
};

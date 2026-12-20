import type { Project } from "@/types/project";

/** Qampus, SaaS platform built at OKAM. */
export const qampus: Project = {
  slug: "qampus",
  type: "professional",
  company: "OKAM",
  role: {
    fr: "Développeuse web full-stack",
    en: "Full-stack web developer",
  },
  title: {
    fr: "Qampus",
    en: "Qampus",
  },
  summary: {
    fr: "Plateforme SaaS de gestion des étudiants-athlètes universitaires, utilisée par 2 universités et environ 700 utilisateurs.",
    en: "SaaS platform for managing university student-athletes, used by 2 universities and about 700 users.",
  },
  description: {
    fr: [
      "Mise en place du socle technique (Tailwind CSS, Storybook, Supabase) et rédaction des ADR qui documentent les décisions d'architecture.",
      "Conception d'un modèle relationnel de plus de 120 tables dans une architecture multi-tenant multi-schémas, avec gestion des migrations. La logique métier vit en base, dans des fonctions SQL et des triggers PostgreSQL.",
      "Sécurisation de l'application avec des politiques RLS (Row Level Security), des droits d'accès par rôle et des tests automatisés.",
      "Création du thème et du design system : des composants réutilisables et accessibles, testés dans Storybook.",
      "Développement du moteur de calcul d'admissibilité sportive selon les règles académiques et celles de la ligue, des processus de fin de session et de fin d'année avec archivage, de formulaires d'inscription multi-étapes et d'un module de gestion documentaire.",
      "Travail en mode agile : rédaction des user stories, découpage des tâches, revue de code et présentation des fonctionnalités livrées au client.",
    ],
    en: [
      "Set up the technical foundation (Tailwind CSS, Storybook, Supabase) and wrote the ADRs documenting architecture decisions.",
      "Designed a relational model of more than 120 tables in a multi-tenant, multi-schema architecture, with migration management. Business logic lives in the database, in SQL functions and PostgreSQL triggers.",
      "Secured the application with RLS (Row Level Security) policies, role-based access rights and automated tests.",
      "Created the theme and design system: reusable, accessible components tested in Storybook.",
      "Built the athletic eligibility engine following academic and league rules, end-of-term and end-of-year processes with archiving, multi-step registration forms and a document management module.",
      "Worked in an agile setting: writing user stories, splitting tasks, code reviews and demoing delivered features to the client.",
    ],
  },
  technologies: [
    "TypeScript",
    "React",
    "Next.js",
    "PostgreSQL",
    "Supabase",
    "Tailwind CSS",
    "Storybook",
    "Nx",
    "Playwright",
  ],
  // TODO: confirm the start month.
  startDate: "2026-02",
  video: {
    src: "/videos/qampus.mp4",
    title: {
      fr: "Démo de Qampus : tableau de bord, liste des étudiants, admissibilité et documents (vue administrateur, données de démonstration)",
      en: "Qampus demo: dashboard, student list, eligibility and documents (administrator view, demo data)",
    },
    poster: "/videos/qampus.jpg",
    width: 1920,
    height: 1080,
  },
};

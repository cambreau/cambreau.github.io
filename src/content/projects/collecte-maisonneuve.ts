import type { Project } from "@/types/project";
import { maisonneuveProgram } from "./maisonneuve";

/** Collecte Maisonneuve, assignment of the framework (Laravel) course. */
export const collecteMaisonneuve: Project = {
  slug: "collecte-maisonneuve",
  type: "academic",
  ...maisonneuveProgram,
  title: {
    fr: "Collecte Maisonneuve",
    en: "Collecte Maisonneuve",
  },
  summary: {
    fr: "Réseau étudiant bilingue en Laravel : répertoire des étudiants, authentification, articles et partage de documents.",
    en: "Bilingual student network built with Laravel: student directory, authentication, articles and document sharing.",
  },
  description: {
    fr: [
      "Travail pratique du cours Cadriciel, réalisé avec Laravel et des vues Blade.",
      "Répertoire des étudiants avec leur ville, authentification, publication d'articles et partage de documents.",
      "Interface en français et en anglais grâce à un middleware de choix de la langue.",
    ],
    en: [
      "Assignment of the framework course, built with Laravel and Blade views.",
      "Student directory with their city, authentication, article publishing and document sharing.",
      "French and English interface through a language selection middleware.",
    ],
  },
  technologies: ["Laravel", "PHP", "Blade", "MySQL", "CSS"],
  startDate: "2025-10",
  endDate: "2025-11",
  links: { repository: "https://github.com/cambreau/Collecte-Maisonneuve" },
};

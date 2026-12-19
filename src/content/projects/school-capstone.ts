import type { Project } from "@/types/project";

/** Sample academic project. TODO: replace with a real project. */
export const schoolCapstone: Project = {
  slug: "school-capstone",
  type: "academic",
  school: "École Exemple",
  program: {
    fr: "Techniques d'intégration multimédia",
    en: "Multimedia Integration Techniques",
  },
  title: {
    fr: "Application de réservation de salles",
    en: "Room booking application",
  },
  summary: {
    fr: "Projet de fin d'études : application web permettant de réserver des salles de cours, en équipe de quatre.",
    en: "Capstone project: web application to book classrooms, built in a team of four.",
  },
  description: {
    fr: [
      "Exemple de projet académique : remplace ce texte par la description de ton propre projet.",
      "Conception des maquettes, intégration de l'interface et développement de l'API, avec des tests automatisés.",
    ],
    en: [
      "Sample academic project: replace this text with the description of your own project.",
      "Designed the mockups, built the interface and developed the API, with automated tests.",
    ],
  },
  technologies: ["React", "PHP", "MySQL", "Figma"],
  startDate: "2024-01",
  endDate: "2024-05",
  links: {
    repository: "https://github.com/cambreau",
  },
  featured: true,
};

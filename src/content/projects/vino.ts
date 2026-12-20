import type { Project } from "@/types/project";
import { maisonneuveProgram } from "./maisonneuve";

/** Vino, team project of the "Projet Web 2" course. */
export const vino: Project = {
  slug: "vino",
  type: "academic",
  ...maisonneuveProgram,
  title: {
    fr: "Vino",
    en: "Vino",
  },
  summary: {
    fr: "Application web de gestion de cellier à vin, réalisée en équipe de cinq : celliers, bouteilles du catalogue SAQ, notes de dégustation et liste d'achat.",
    en: "Wine cellar management web app built by a team of five: cellars, bottles from the SAQ catalogue, tasting notes and a shopping list.",
  },
  description: {
    fr: [
      "Projet Web 2 de l'AEC, réalisé en équipe de cinq personnes avec des conventions de code communes.",
      "Front-end en React (Vite, React Router, Tailwind CSS) et API REST en Node.js et Express, adossée à une base de données SQL.",
      "Importation du catalogue de la SAQ par script, gestion de plusieurs celliers par utilisateur, notes de dégustation et liste d'achat.",
    ],
    en: [
      '"Projet Web 2" course of the AEC, built by a team of five with shared code conventions.',
      "React front end (Vite, React Router, Tailwind CSS) and a Node.js and Express REST API backed by a SQL database.",
      "SAQ catalogue imported by script, several cellars per user, tasting notes and a shopping list.",
    ],
  },
  technologies: [
    "React",
    "Vite",
    "React Router",
    "Tailwind CSS",
    "Node.js",
    "Express",
    "SQL",
  ],
  startDate: "2025-11",
  endDate: "2025-12",
  links: { repository: "https://github.com/cambreau/Vino" },
  featured: true,
  video: {
    src: "/videos/vino.mp4",
    title: {
      fr: "Démo de Vino : catalogue SAQ, ajout au cellier, note de dégustation et liste d'achat",
      en: "Vino demo: SAQ catalogue, adding to a cellar, tasting note and shopping list",
    },
    poster: "/videos/vino.jpg",
    width: 1440,
    height: 900,
  },
};

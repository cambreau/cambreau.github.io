import type { Project } from "@/types/project";

/** Sample personal project. TODO: replace with a real project. */
export const recipeFinder: Project = {
  slug: "recipe-finder",
  type: "personal",
  title: {
    fr: "Chercheur de recettes",
    en: "Recipe finder",
  },
  summary: {
    fr: "Petite application pour trouver des recettes à partir des ingrédients disponibles dans le frigo.",
    en: "Small app to find recipes based on the ingredients available in the fridge.",
  },
  description: {
    fr: [
      "Exemple de projet personnel : remplace ce texte par la description de ton propre projet.",
      "Recherche instantanée, filtres par régime alimentaire et fonctionnement hors ligne.",
    ],
    en: [
      "Sample personal project: replace this text with the description of your own project.",
      "Instant search, dietary filters and offline support.",
    ],
  },
  technologies: ["React", "TypeScript", "Vite"],
  startDate: "2023-06",
  endDate: "2023-08",
  links: {
    repository: "https://github.com/cambreau",
  },
  featured: true,
};

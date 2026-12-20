import type { Project } from "@/types/project";
import { maisonneuveProgram } from "./maisonneuve";

/** "Un Second Tour De Jeux", React application. */
export const secondRoundOfGames: Project = {
  slug: "un-second-tour-de-jeux",
  type: "academic",
  ...maisonneuveProgram,
  title: {
    fr: "Un Second Tour De Jeux",
    en: "Un Second Tour De Jeux",
  },
  // TODO: confirm the purpose of the store (second-hand games?).
  summary: {
    fr: "Boutique en ligne de jeux avec un catalogue filtrable, en React, alimentée par une petite API Node.js.",
    en: "Online game store with a filterable catalogue, built in React and fed by a small Node.js API.",
  },
  description: {
    fr: [
      "Application monopage en React (Vite) découpée en composants : accueil, bannière et catalogue de produits avec filtres.",
      "API REST en Node.js qui sert les produits à partir d'une base de données JSON.",
    ],
    en: [
      "React single-page application (Vite) split into components: home page, banner and a product catalogue with filters.",
      "Node.js REST API serving the products from a JSON database.",
    ],
  },
  technologies: ["React", "Vite", "JavaScript", "Node.js", "CSS"],
  startDate: "2025-09",
  endDate: "2025-10",
  video: {
    src: "/videos/un-second-tour-de-jeux.mp4",
    title: {
      fr: "Démo d'Un Second Tour De Jeux : catalogue, filtres par catégorie et panier",
      en: "Un Second Tour De Jeux demo: catalogue, category filters and cart",
    },
    poster: "/videos/un-second-tour-de-jeux.jpg",
    width: 1440,
    height: 900,
  },
  links: { repository: "https://github.com/cambreau/UnSecondTourDeJeux" },
};

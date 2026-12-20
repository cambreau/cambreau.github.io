import type { Project } from "@/types/project";
import { maisonneuveProgram } from "./maisonneuve";

/** Vedge, website of a vegan restaurant chain built in a team of two. */
export const vedge: Project = {
  slug: "vedge",
  type: "academic",
  ...maisonneuveProgram,
  title: {
    fr: "Vedge",
    en: "Vedge",
  },
  summary: {
    fr: "Site Web d'une chaîne de restaurants véganes, conçu en équipe de deux en HTML et CSS, du design à l'intégration.",
    en: "Website of a vegan restaurant chain, designed in a team of two in HTML and CSS, from design to integration.",
  },
  description: {
    fr: [
      "Projet du cours Création et design de site Web, réalisé avec Loubna Souiba : trois pages pour un restaurant végane fictif (accueil, franchise de Val-Jalbert et « Notre philosophie »).",
      "Ordre des sections justifié dans un argumentaire : informations pratiques, avis clients, menus, promotions, groupes, puis appel à la réservation.",
      "Intégration en HTML sémantique et CSS découpé par composant, mise en page adaptative, palette de couleurs définie, pages validées avec le validateur du W3C et l'outil d'accessibilité WAVE.",
    ],
    en: [
      "Project for the Website creation and design course, made with Loubna Souiba: three pages for a fictional vegan restaurant (home, Val-Jalbert franchise and “Our philosophy”).",
      "Section order justified in a written rationale: practical information, customer reviews, menus, promotions, groups, then a call to book a table.",
      "Built with semantic HTML and CSS split by component, responsive layout, a defined color palette, pages checked with the W3C validator and the WAVE accessibility tool.",
    ],
  },
  technologies: ["HTML", "CSS"],
  startDate: "2025-03",
  endDate: "2025-04",
  video: {
    src: "/videos/vedge.mp4",
    title: {
      fr: "Démo de Vedge : page d'accueil, page « Notre philosophie » et page de la franchise de Val-Jalbert",
      en: "Vedge demo: home page, “Our philosophy” page and Val-Jalbert franchise page",
    },
    poster: "/videos/vedge.jpg",
    width: 1440,
    height: 900,
  },
  links: {
    demo: "https://cambreau.github.io/Vedge/",
    repository: "https://github.com/cambreau/Vedge",
  },
};

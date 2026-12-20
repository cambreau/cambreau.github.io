import type { Project } from "@/types/project";
import { maisonneuveProgram } from "./maisonneuve";

/** Stampee, first solo school project (4 weeks). */
export const stampee: Project = {
  slug: "stampee",
  type: "academic",
  ...maisonneuveProgram,
  title: {
    fr: "Stampee",
    en: "Stampee",
  },
  summary: {
    fr: "Plateforme d'enchères de timbres pour collectionneurs, réalisée seule en 4 semaines avec une architecture MVC en PHP.",
    en: "Stamp auction platform for collectors, built solo in 4 weeks with a PHP MVC architecture.",
  },
  description: {
    fr: [
      "Mandat : créer une plateforme d'enchères de timbres accessible à l'échelle mondiale, intuitive et élégante, qui réponde aux attentes des collectionneurs philatélistes.",
      "Architecture MVC en PHP écrite à la main (routeur, contrôleurs, modèles CRUD) avec des gabarits Twig et la gestion des images par Intervention Image.",
      "Catalogue et fiches détaillées des enchères, mises, favoris, inscription et profil des membres, ajout et modification de timbres.",
    ],
    en: [
      "Brief: build a stamp auction platform that is available worldwide, intuitive and elegant, and meets the expectations of philatelist collectors.",
      "Hand-written PHP MVC architecture (router, controllers, CRUD models) with Twig templates and image handling through Intervention Image.",
      "Auction catalogue and detail pages, bids, favourites, member sign-up and profile, adding and editing stamps.",
    ],
  },
  technologies: ["PHP", "Twig", "JavaScript", "CSS", "MySQL"],
  startDate: "2025-08",
  endDate: "2025-08",
  links: {
    demo: "https://e2496543.webdev.cmaisonneuve.qc.ca/stampee/",
    repository: "https://github.com/cambreau/Projet_Stampee",
  },
};

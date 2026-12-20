import type { Project } from "@/types/project";

/** DeepL translation module for Directus, built at OKAM for Vanier College. */
export const deeplTranslationTool: Project = {
  slug: "deepl-translation-tool",
  type: "professional",
  company: "OKAM",
  role: {
    fr: "Développeuse web full-stack",
    en: "Full-stack web developer",
  },
  title: {
    fr: "Outil de traduction DeepL pour Directus",
    en: "DeepL translation tool for Directus",
  },
  summary: {
    fr: "Module de traduction automatique pour le CMS Directus de Vanier College, avec glossaire terminologique et révision humaine avant publication.",
    en: "Machine translation module for Vanier College's Directus CMS, with a terminology glossary and human review before publishing.",
  },
  description: {
    fr: [
      "Conception de A à Z du module, à partir d'une simple idée : fonctionnement et design de l'interface.",
      "Définition du MVP, planification et estimation d'une livraison par étapes, pour obtenir un module réutilisable.",
      "Intégration de l'API DeepL : traduction automatique, glossaire terminologique et révision humaine avant publication.",
    ],
    en: [
      "Designed the module end to end, starting from a simple idea: how it works and how the interface looks.",
      "Defined the MVP, then planned and estimated a staged delivery to produce a reusable module.",
      "Integrated the DeepL API: machine translation, a terminology glossary and human review before publishing.",
    ],
  },
  technologies: ["Directus", "DeepL API", "TypeScript"],
  startDate: "2026-10",
  // TODO: add the demo URL: links: { demo: "https://…" }.
  featured: true,
};

/**
 * @file LinkedIn recommendations shown on the site.
 *
 * LinkedIn has no public API for recommendations: copy each one by hand from
 * your profile (Recommendations section, "Received" tab), with the link to
 * its author's LinkedIn profile. Keep the original text in its language and
 * add a translation in the other one.
 *
 * TODO: replace these placeholder recommendations with real ones.
 */

import { sortRecommendations } from "@/lib/recommendations";
import type { Recommendation } from "@/types/recommendation";

/** Recommendations as copied from LinkedIn, in any order. */
const entries: Recommendation[] = [
  {
    id: "sample-manager",
    author: "Alex Exemple",
    authorTitle: {
      fr: "Directeur·rice technique",
      en: "Technical director",
    },
    company: "Entreprise Exemple",
    relation: {
      fr: "Gestionnaire direct·e",
      en: "Direct manager",
    },
    date: "2025-06-12",
    originalLanguage: "fr",
    text: {
      fr: [
        "Exemple de recommandation : remplace ce texte par une vraie recommandation copiée depuis LinkedIn.",
        "Rigueur, curiosité et un grand souci de l'accessibilité : un plaisir de travailler ensemble.",
      ],
      en: [
        "Sample recommendation: replace this text with a real recommendation copied from LinkedIn.",
        "Thorough, curious and deeply committed to accessibility: a pleasure to work with.",
      ],
    },
    linkedinUrl: "https://www.linkedin.com/in/sample-manager/",
  },
  {
    id: "sample-teacher",
    author: "Sam Example",
    authorTitle: {
      fr: "Enseignant·e en développement web",
      en: "Web development teacher",
    },
    company: "École Exemple",
    relation: {
      fr: "Enseignant·e",
      en: "Teacher",
    },
    date: "2024-05-30",
    originalLanguage: "en",
    text: {
      fr: [
        "Exemple de recommandation rédigée en anglais à l'origine : la version française est une traduction.",
        "Un·e étudiant·e qui pose les bonnes questions et livre un travail soigné.",
      ],
      en: [
        "Sample recommendation originally written in English: the French version is a translation.",
        "A student who asks the right questions and delivers polished work.",
      ],
    },
    linkedinUrl: "https://www.linkedin.com/in/sample-teacher/",
  },
];

/** Every recommendation, sorted from most recent to oldest. */
export const recommendations = sortRecommendations(entries);

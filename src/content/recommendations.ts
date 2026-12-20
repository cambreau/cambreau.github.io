/**
 * @file LinkedIn recommendations shown on the site.
 *
 * LinkedIn has no public API for recommendations: copy each one by hand from
 * your profile (Recommendations section, "Received" tab), with the link to
 * its author's LinkedIn profile. Keep the original text in its language and
 * add a translation in the other one.
 */

import { sortRecommendations } from "@/lib/recommendations";
import type { Recommendation } from "@/types/recommendation";

/** Recommendations as copied from LinkedIn, in any order. */
const entries: Recommendation[] = [
  {
    id: "philippe-geoffrion",
    author: "Philippe Geoffrion",
    authorTitle: {
      fr: "Chef de projet",
      en: "Project manager",
    },
    company: "Okam",
    relation: {
      fr: "Même équipe",
      en: "Same team",
    },
    date: "2026-12-16",
    originalLanguage: "fr",
    text: {
      fr: [
        "Dès son arrivée chez Okam, j'ai eu la chance de collaborer avec Camille sur un projet d'envergure. Sa capacité à apprendre à une vitesse impressionnante lui a permis de développer de nouvelles compétences et de livrer un travail d'une grande qualité. Elle a fait preuve d'une rigueur remarquable dans chacune de ses réalisations, qu'il s'agisse de la tâche la plus simple ou de la fonctionnalité la plus complexe. Au-delà de son professionnalisme, sa bonne humeur et sa chaleur humaine font d'elle une collègue exceptionnelle.",
      ],
      en: [
        "From the moment she joined Okam, I had the chance to work with Camille on a large-scale project. Her impressive ability to learn quickly allowed her to build new skills and deliver high-quality work. She showed remarkable rigour in everything she did, from the simplest task to the most complex feature. Beyond her professionalism, her good humour and warmth make her an exceptional colleague.",
      ],
    },
    linkedinUrl: "https://www.linkedin.com/in/philgeoffrion/",
  },
  {
    id: "guillaume-harvey",
    author: "Guillaume Harvey",
    authorTitle: {
      fr: "Enseignant",
      en: "Teacher",
    },
    company: "Collège de Maisonneuve",
    relation: {
      fr: "Enseignant",
      en: "Teacher",
    },
    date: "2026-07-18",
    originalLanguage: "fr",
    text: {
      fr: [
        "Camille était une excellente étudiante, très consciencieuse et avec le soucis du travail bien fait. Elle a acquise avec succès toutes les compétences nécessaires pour un emploi de développeuse Web full-stack et elle a démontré un désir d'aller plus loin dans ses apprentissages en dépassant les exigences tout au long de la formation. Avec ses très bonnes habitudes d'auto-formation, elle saura apprendre rapidement les spécificités technologiques d'un nouvel emploi.",
      ],
      en: [
        "Camille was an excellent student, very conscientious and committed to doing things right. She successfully acquired all the skills needed for a full-stack web developer position and showed a desire to push her learning further, going beyond the requirements throughout the program. With her strong self-learning habits, she will quickly pick up the technical specifics of a new job.",
      ],
    },
    linkedinUrl: "https://www.linkedin.com/in/guillaume-harvey-2413713a9/",
  },
  {
    id: "maxime-lacasse-germain",
    author: "Maxime Lacasse Germain",
    authorTitle: {
      fr: "Enseignant",
      en: "Teacher",
    },
    company: "Collège de Maisonneuve",
    relation: {
      fr: "Enseignant",
      en: "Teacher",
    },
    date: "2026-07-17",
    originalLanguage: "fr",
    text: {
      fr: [
        "J'ai eu le plaisir d'enseigner à Camille dans le cadre du programme de Conception et programmation de sites Web au Collège de Maisonneuve.",
        "Tout au long de son parcours, elle s'est démarquée par son implication, son sérieux et la qualité remarquable de ses réalisations. Ses projets dépassaient constamment les attentes, tant sur le plan technique que sur celui de la réflexion et de la finition.",
        "Ce qui m'a particulièrement marqué est sa volonté d'aller au-delà du simple fonctionnement d'une application. Elle cherchait à comprendre les principes sous-jacents et à maîtriser les subtilités des technologies abordées. Cette curiosité, combinée à une excellente rigueur, lui a permis de progresser rapidement et de développer de solides compétences en développement Web.",
        "Je recommande Camille sans hésitation à toute organisation à la recherche d'une développeuse Web motivée, consciencieuse et désireuse d'apprendre continuellement. Je suis convaincu qu'elle saura apporter une réelle valeur à toute équipe de développement et qu'elle poursuivra son évolution professionnelle avec la même excellence qu'elle a démontrée durant sa formation.",
      ],
      en: [
        "I had the pleasure of teaching Camille in the Web Design and Programming program at Collège de Maisonneuve.",
        "Throughout the program, she stood out for her involvement, her seriousness and the remarkable quality of her work. Her projects consistently exceeded expectations, both technically and in terms of thinking and finish.",
        "What struck me most was her drive to go beyond simply making an application work. She sought to understand the underlying principles and to master the subtleties of the technologies we covered. This curiosity, combined with excellent rigour, allowed her to progress quickly and build solid web development skills.",
        "I recommend Camille without hesitation to any organization looking for a motivated, conscientious web developer eager to keep learning. I am convinced she will bring real value to any development team and continue her professional growth with the same excellence she showed during her training.",
      ],
    },
    linkedinUrl: "https://www.linkedin.com/in/maximelacassegermain/",
  },
  {
    id: "mathieu-ledeur",
    author: "Mathieu Ledeur",
    authorTitle: {
      fr: "Technicien de support informatique",
      en: "IT support technician",
    },
    company: "CBC/Radio-Canada",
    relation: {
      fr: "Camarade d'études",
      en: "Classmate",
    },
    date: "2026-07-16",
    originalLanguage: "fr",
    text: {
      fr: [
        "J'ai eu la chance de collaborer avec Camille, et elle est sans aucun doute le profil que toute équipe aimerait compter dans ses rangs. Dotée d'un esprit très vif, elle propose constamment des idées particulièrement pertinentes. Très réactive face à n'importe quelle situation, elle est toujours prête à soutenir ses collègues, ce qui en fait une collaboratrice précieuse.",
        "Durant notre parcours commun, elle a fait preuve d'une grande curiosité, d'un esprit d'analyse aiguisé et d'un raisonnement logique très poussé. C'est pour toutes ces qualités que je lui souhaite une excellente continuation professionnelle. L'équipe qui fera le choix de l'intégrer aura beaucoup de chance !",
      ],
      en: [
        "I had the chance to work with Camille, and she is without a doubt the kind of person every team would love to have. Quick-witted, she constantly comes up with highly relevant ideas. Very responsive in any situation, she is always ready to support her colleagues, which makes her a valuable collaborator.",
        "Throughout our time studying together, she showed great curiosity, a sharp analytical mind and very strong logical reasoning. For all these qualities, I wish her an excellent professional future. The team that chooses to bring her on board will be very lucky!",
      ],
    },
    linkedinUrl: "https://www.linkedin.com/in/mathieu-ledeur-439396247/",
  },
];

/** Every recommendation, sorted from most recent to oldest. */
export const recommendations = sortRecommendations(entries);

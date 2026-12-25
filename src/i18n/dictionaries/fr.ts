/**
 * @file French dictionary: the **reference** for interface copy.
 *
 * The shape of this object defines the {@link Dictionary} type. The English
 * dictionary must match it exactly: a missing or extra key fails the build.
 *
 * Conventions:
 * - `{name}` is a placeholder replaced with `interpolate()`;
 * - `{ zero?, one, other }` objects are plural forms for `pluralize()`;
 * - keys ending in `label` are used as `aria-label`.
 *
 * Values stay serializable (no functions) so they can be passed to Client
 * Components.
 */
export const fr = {
  meta: {
    titleTemplate: "%s · Portfolio",
    defaultTitle: "Portfolio",
    description:
      "Portfolio : projets professionnels, académiques et personnels, et recommandations.",
  },
  common: {
    externalLinkHint: "(s'ouvre dans un nouvel onglet)",
    present: "aujourd'hui",
  },
  skipLink: "Aller au contenu principal",
  nav: {
    label: "Navigation principale",
    home: "Accueil",
    projects: "Projets",
    recommendations: "Recommandations",
  },
  languageSwitcher: {
    label: "Choix de la langue",
  },
  footer: {
    socialLabel: "Réseaux sociaux",
    copyright: "© {year} {name}",
    builtWith: "Site statique conçu avec Next.js et Tailwind CSS.",
    backToTop: "Retour en haut de la page",
  },
  home: {
    greeting: "Bonjour, je suis",
    contactCta: "Me contacter",
    projectsCta: "Voir mes projets",
    aboutTitle: "À propos",
    featuredTitle: "Projets en vedette",
    featuredCta: "Voir tous les projets",
    recommendationsTitle: "Ce qu'on dit de mon travail",
    recommendationsMore: "Voir plus de recommandations",
    stats: {
      projects: { one: "Projet", other: "Projets" },
      recommendations: { one: "Recommandation", other: "Recommandations" },
      technologies: { one: "Technologie", other: "Technologies" },
    },
    contactTitle: "Un projet en tête ? Parlons-en.",
    contactText:
      "Une idée, un poste ou une collaboration à proposer ? Écrivez-moi, je réponds rapidement.",
    resumeIntro: "Ou consultez mon CV :",
    resumeLabels: {
      fr: "CV en français (PDF)",
      en: "CV en anglais (PDF)",
    },
  },
  projects: {
    title: "Projets",
    intro:
      "Une sélection de projets réalisés en entreprise, pendant mes études ou par curiosité.",
    types: {
      professional: "Professionnel",
      academic: "Académique",
      personal: "Personnel",
    },
    filters: {
      label: "Filtrer les projets",
      typeLegend: "Type de projet",
      all: "Tous",
      companyLabel: "Entreprise",
      schoolLabel: "École",
      allCompanies: "Toutes les entreprises",
      allSchools: "Toutes les écoles",
      technologyLabel: "Technologie",
      allTechnologies: "Toutes les technologies",
      reset: "Réinitialiser les filtres",
    },
    results: {
      zero: "Aucun projet ne correspond à ces filtres.",
      one: "{count} projet affiché",
      other: "{count} projets affichés",
    },
    card: {
      technologiesLabel: "Technologies utilisées",
      demo: "Démo",
      demoLabel: "Voir la démo vidéo : {title}",
      closeDemo: "Fermer la vidéo",
    },
    detail: {
      back: "Retour aux projets",
      period: "Période",
      company: "Entreprise",
      role: "Poste",
      school: "École",
      program: "Programme",
      technologies: "Technologies",
      links: "Liens",
      demo: "Voir le site",
      repository: "Code source",
      caseStudy: "Étude de cas",
      video: "Démonstration vidéo",
      videoFallback:
        "Votre navigateur ne peut pas lire cette vidéo. Vous pouvez la télécharger :",
      videoDownload: "télécharger la vidéo",
    },
  },
  recommendations: {
    title: "Recommandations",
    intro:
      "Des recommandations laissées sur mon profil LinkedIn par des collègues, gestionnaires et enseignant·e·s.",
    seeAllOnLinkedIn: "Voir toutes mes recommandations sur LinkedIn",
    authorProfileLabel: "Profil LinkedIn : {name}",
    textRegionLabel: "Recommandation de {name}",
    translatedFrom: {
      fr: "Traduit du français",
      en: "Traduit de l'anglais",
    },
  },
  notFound: {
    title: "Page introuvable",
    description: "La page demandée n'existe pas ou a été déplacée.",
    backHome: "Retour à l'accueil",
  },
  languageChoice: {
    title: "Choisissez votre langue",
    redirecting: "Redirection selon la langue de votre navigateur…",
  },
};

/** Shape of the interface copy, inferred from the French dictionary. */
export type Dictionary = typeof fr;

import type { Dictionary } from "./fr";

/**
 * @file English dictionary.
 *
 * Typed with {@link Dictionary}: every key of the French dictionary must be
 * present here, and no other.
 */
export const en: Dictionary = {
  meta: {
    titleTemplate: "%s · Portfolio",
    defaultTitle: "Portfolio",
    description:
      "Portfolio: professional, academic and personal projects, and recommendations.",
  },
  common: {
    externalLinkHint: "(opens in a new tab)",
    present: "present",
  },
  skipLink: "Skip to main content",
  nav: {
    label: "Main navigation",
    home: "Home",
    projects: "Projects",
    recommendations: "Recommendations",
  },
  languageSwitcher: {
    label: "Language selection",
  },
  footer: {
    socialLabel: "Social media",
    copyright: "© {year} {name}",
    builtWith: "Static site built with Next.js and Tailwind CSS.",
    backToTop: "Back to top",
  },
  home: {
    greeting: "Hi, I'm",
    contactCta: "Get in touch",
    projectsCta: "See my projects",
    aboutTitle: "About me",
    featuredTitle: "Featured projects",
    featuredCta: "See all projects",
    recommendationsTitle: "What people say about my work",
    recommendationsMore: "See more recommendations",
    stats: {
      projects: { one: "Project", other: "Projects" },
      recommendations: { one: "Recommendation", other: "Recommendations" },
      technologies: { one: "Technology", other: "Technologies" },
    },
    contactTitle: "Have a project in mind? Let's talk.",
    contactText:
      "An idea, a role or a collaboration to suggest? Get in touch, I reply quickly.",
    resumeIntro: "Or read my résumé:",
    resumeLabels: {
      fr: "Résumé in French (PDF)",
      en: "Résumé in English (PDF)",
    },
  },
  projects: {
    title: "Projects",
    intro:
      "A selection of projects built at work, during my studies, or out of curiosity.",
    types: {
      professional: "Professional",
      academic: "Academic",
      personal: "Personal",
    },
    filters: {
      label: "Filter projects",
      typeLegend: "Project type",
      all: "All",
      companyLabel: "Company",
      schoolLabel: "School",
      allCompanies: "All companies",
      allSchools: "All schools",
      technologyLabel: "Technology",
      allTechnologies: "All technologies",
      reset: "Reset filters",
    },
    results: {
      zero: "No project matches these filters.",
      one: "{count} project shown",
      other: "{count} projects shown",
    },
    card: {
      technologiesLabel: "Technologies used",
      demo: "Demo",
      demoLabel: "Watch the demo video: {title}",
      closeDemo: "Close the video",
    },
    detail: {
      back: "Back to projects",
      period: "Period",
      company: "Company",
      role: "Role",
      school: "School",
      program: "Program",
      technologies: "Technologies",
      links: "Links",
      demo: "Visit the site",
      repository: "Source code",
      caseStudy: "Case study",
      video: "Video demo",
      videoFallback:
        "Your browser cannot play this video. You can download it:",
      videoDownload: "download the video",
    },
  },
  recommendations: {
    title: "Recommendations",
    intro:
      "Recommendations left on my LinkedIn profile by colleagues, managers and teachers.",
    seeAllOnLinkedIn: "See all my recommendations on LinkedIn",
    textRegionLabel: "Recommendation from {name}",
    authorProfileLabel: "{name}'s LinkedIn profile",
    translatedFrom: {
      fr: "Translated from French",
      en: "Translated from English",
    },
  },
  notFound: {
    title: "Page not found",
    description: "The page you requested does not exist or has moved.",
    backHome: "Back to home page",
  },
  languageChoice: {
    title: "Choose your language",
    redirecting: "Redirecting based on your browser language…",
  },
};

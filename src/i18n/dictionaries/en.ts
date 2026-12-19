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
  header: {
    homeLinkLabel: "{name}, back to home page",
  },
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
  },
  home: {
    greeting: "Hi, I'm",
    contactCta: "Get in touch",
    projectsCta: "See my projects",
    featuredTitle: "Featured projects",
    featuredCta: "See all projects",
    recommendationsTitle: "What people say about my work",
    recommendationsCta: "See all recommendations",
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
      readMore: "View project",
      technologiesLabel: "Technologies used",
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
    },
  },
  recommendations: {
    title: "Recommendations",
    intro:
      "Recommendations left on my LinkedIn profile by colleagues, managers and teachers.",
    seeAllOnLinkedIn: "See all my recommendations on LinkedIn",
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

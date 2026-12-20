import type { Localized } from "@/types/i18n";

/**
 * Context in which a project was made:
 * - `professional`: built at a company;
 * - `academic`: built as part of a study program;
 * - `personal`: side project.
 */
export type ProjectType = "professional" | "academic" | "personal";

/** Illustration of a project. */
export type ProjectImage = {
  /** Path from `public/` (e.g. `/projects/my-project.png`). */
  src: string;
  /** Translated alternative text describing what the image shows. */
  alt: Localized<string>;
  /** Intrinsic width in pixels (prevents layout shifts). */
  width: number;
  /** Intrinsic height in pixels. */
  height: number;
};

/** Demo video of a project, played on its detail page. */
export type ProjectVideo = {
  /** Path from `public/` (e.g. `/videos/my-project.mp4`). MP4 (H.264) plays everywhere. */
  src: string;
  /** MIME type of the file (default `video/mp4`). */
  type?: string;
  /** Translated title of the video, announced by screen readers. */
  title: Localized<string>;
  /** Optional still image shown before playback, path from `public/`. */
  poster?: string;
  /**
   * Captions per locale, as WebVTT paths from `public/`. Required when the
   * video has narration (WCAG 1.2.2); omit them only for a silent demo,
   * which is then played muted.
   */
  captions?: Partial<Localized<string>>;
  /** Intrinsic width in pixels (reserves space, prevents layout shifts). */
  width: number;
  /** Intrinsic height in pixels. */
  height: number;
};

/** Optional external links of a project. */
export type ProjectLinks = {
  /** Live site or demo. */
  demo?: string;
  /** Source code repository. */
  repository?: string;
  /** Case study or in-depth article. */
  caseStudy?: string;
};

/** Fields shared by every project type. */
type ProjectBase = {
  /** Unique identifier used in the URL (`/fr/projects/<slug>/`). Kebab-case. */
  slug: string;
  /** Project title. */
  title: Localized<string>;
  /** One or two sentence summary shown on the card. */
  summary: Localized<string>;
  /** Detailed description, one item per paragraph. */
  description: Localized<string[]>;
  /** Technologies or tools used (proper nouns, not translated). */
  technologies: string[];
  /** Start date as ISO `YYYY-MM` or `YYYY-MM-DD`. */
  startDate: string;
  /** End date as ISO; omitted while the project is ongoing. */
  endDate?: string;
  /** Illustration. */
  image?: ProjectImage;
  /** Demo video. */
  video?: ProjectVideo;
  /** External links. */
  links?: ProjectLinks;
  /** Highlighted on the home page. */
  featured?: boolean;
};

/** Project built at a company. */
export type ProfessionalProject = ProjectBase & {
  type: "professional";
  /** Company name (proper noun, not translated). */
  company: string;
  /** Position held during the project. */
  role?: Localized<string>;
};

/** Project built at school. */
export type AcademicProject = ProjectBase & {
  type: "academic";
  /** School name (proper noun, not translated). */
  school: string;
  /** Study program. */
  program: Localized<string>;
};

/** Personal project. */
export type PersonalProject = ProjectBase & {
  type: "personal";
};

/**
 * A portfolio project.
 *
 * Discriminated union on `type`: TypeScript requires `company` for a
 * professional project, and `school` + `program` for an academic one.
 */
export type Project = ProfessionalProject | AcademicProject | PersonalProject;

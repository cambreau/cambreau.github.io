import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Project } from "@/types/project";
import { ProjectCard, type ProjectCardHeadingLevel } from "./ProjectCard";

/** Props of {@link ProjectGrid}. */
export type ProjectGridProps = {
  /** Projects to display, in order. */
  projects: Project[];
  /** Display locale. */
  locale: Locale;
  /** Translated project copy (`dictionary.projects`). */
  labels: Dictionary["projects"];
  /** Translated label of an ongoing period (`dictionary.common.present`). */
  presentLabel: string;
  /** Heading level of the card titles (default `h2`). */
  headingLevel?: ProjectCardHeadingLevel;
};

/**
 * Responsive grid of project cards, rendered as a list so screen readers
 * announce the number of projects.
 */
export function ProjectGrid({
  projects,
  locale,
  labels,
  presentLabel,
  headingLevel,
}: ProjectGridProps) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <li key={project.slug}>
          <ProjectCard
            project={project}
            locale={locale}
            labels={labels}
            presentLabel={presentLabel}
            headingLevel={headingLevel}
          />
        </li>
      ))}
    </ul>
  );
}

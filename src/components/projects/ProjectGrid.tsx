import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/cn";
import { staggerStyle } from "@/lib/motion";
import type { Project } from "@/types/project";
import { ProjectCard, type ProjectCardHeadingLevel } from "./ProjectCard";

/**
 * How cards appear: `scroll` rises each card into view as it enters the
 * viewport; `load` plays a staggered entrance as soon as the cards mount
 * (e.g. after a filter change).
 */
export type ProjectGridEntrance = "scroll" | "load";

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
  /** Entrance animation of the cards (default `scroll`). */
  entrance?: ProjectGridEntrance;
  /** Show each card's summary paragraph (default `true`). */
  showSummary?: boolean;
};

/**
 * Responsive grid of project cards, rendered as a list so screen readers
 * announce the number of projects. Entrance animations only run when the
 * visitor allows motion.
 *
 * @param props See {@link ProjectGridProps}.
 * @returns A `<ul>` with one {@link ProjectCard} per project.
 */
export function ProjectGrid({
  projects,
  locale,
  labels,
  presentLabel,
  headingLevel,
  entrance = "scroll",
  showSummary,
}: ProjectGridProps) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => (
        <li
          key={project.slug}
          className={cn(
            entrance === "scroll"
              ? "reveal"
              : "stagger motion-safe:animate-rise",
          )}
          style={entrance === "load" ? staggerStyle(index) : undefined}
        >
          <ProjectCard
            project={project}
            locale={locale}
            labels={labels}
            presentLabel={presentLabel}
            headingLevel={headingLevel}
            position={index + 1}
            showSummary={showSummary}
          />
        </li>
      ))}
    </ul>
  );
}

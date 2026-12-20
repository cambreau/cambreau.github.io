import Link from "next/link";
import { ViewTransition } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/cn";
import { formatDateRange } from "@/lib/format";
import { localize } from "@/lib/i18n";
import {
  getProjectOrganization,
  projectTitleTransitionName,
} from "@/lib/projects";
import { routes } from "@/lib/routes";
import { formatIndex } from "@/lib/text";
import type { Project, ProjectType } from "@/types/project";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { ProjectTypeBadge } from "./ProjectTypeBadge";

/** Heading level of a card title. */
export type ProjectCardHeadingLevel = "h2" | "h3";

/** Props of {@link ProjectCard}. */
export type ProjectCardProps = {
  /** Project to display. */
  project: Project;
  /** Display locale. */
  locale: Locale;
  /** Translated project copy (`dictionary.projects`). */
  labels: Dictionary["projects"];
  /** Translated label of an ongoing period (`dictionary.common.present`). */
  presentLabel: string;
  /** Heading level of the title, to keep the page outline logical (default `h2`). */
  headingLevel?: ProjectCardHeadingLevel;
  /** 1-based position in the list, shown as a decorative number (`01`). */
  position?: number;
};

/** Decorative stripe color of each project type. */
const stripeClasses: Record<ProjectType, string> = {
  professional: "bg-professional-ink",
  academic: "bg-academic-ink",
  personal: "bg-personal-ink",
};

/**
 * Summary card of a project: type, organization, period, summary and
 * technologies.
 *
 * The title is the only link; it is stretched over the whole card
 * (`after:absolute`) so the card is clickable without adding a second,
 * redundant link for screen reader users.
 *
 * Visual details (all decorative): a stripe colored by project type that
 * grows on hover, a pointer-following glow (`data-spotlight`), a lift on
 * hover or keyboard focus, and a title that morphs into the project page
 * heading during navigation (shared view transition).
 *
 * Has no client-only code: usable from Server and Client Components.
 */
export function ProjectCard({
  project,
  locale,
  labels,
  presentLabel,
  headingLevel: Heading = "h2",
  position,
}: ProjectCardProps) {
  const organization = getProjectOrganization(project, locale);

  return (
    <Card
      data-spotlight
      className="group relative h-full gap-4 overflow-hidden hover:border-control-border has-focus-visible:border-control-border motion-safe:transition-[transform,border-color,box-shadow] motion-safe:duration-500 motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-[0_24px_48px_-24px_var(--color-accent)] motion-safe:has-focus-visible:-translate-y-1"
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-x-0 top-0 h-1 origin-left scale-x-[0.2] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-x-100",
          stripeClasses[project.type],
        )}
      />
      <div className="flex items-center justify-between gap-2">
        <span aria-hidden="true" className="font-mono text-sm text-muted">
          {position !== undefined ? formatIndex(position) : null}
        </span>
        <span
          aria-hidden="true"
          className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground motion-safe:transition-[color,background-color,border-color,transform] motion-safe:duration-500 motion-safe:group-hover:rotate-45"
        >
          <Icon name="arrowUpRight" />
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <ProjectTypeBadge type={project.type} labels={labels.types} />
        <p className="font-mono text-xs text-muted">
          {formatDateRange(
            project.startDate,
            project.endDate,
            locale,
            presentLabel,
          )}
        </p>
      </div>
      <Heading className="font-display text-2xl leading-tight font-medium tracking-tight">
        <Link
          href={routes.project(locale, project.slug)}
          className="rounded-sm after:absolute after:inset-0 after:rounded-2xl"
        >
          <ViewTransition
            name={projectTitleTransitionName(project.slug)}
            share="morph"
            default="none"
          >
            <span className="inline-block">
              {localize(project.title, locale)}
            </span>
          </ViewTransition>
        </Link>
      </Heading>
      {organization && (
        <p className="text-sm font-medium text-accent">{organization}</p>
      )}
      <p className="text-muted">{localize(project.summary, locale)}</p>
      <ul
        aria-label={labels.card.technologiesLabel}
        className="mt-auto flex flex-wrap gap-2 pt-2"
      >
        {project.technologies.map((technology) => (
          <li key={technology}>
            <Badge>{technology}</Badge>
          </li>
        ))}
      </ul>
    </Card>
  );
}

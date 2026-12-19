import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatDateRange } from "@/lib/format";
import { localize } from "@/lib/i18n";
import { getProjectOrganization } from "@/lib/projects";
import { routes } from "@/lib/routes";
import type { Project } from "@/types/project";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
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
};

/**
 * Summary card of a project: type, organization, period, summary and
 * technologies.
 *
 * The title is the only link; it is stretched over the whole card
 * (`after:absolute`) so the card is clickable without adding a second,
 * redundant link for screen reader users.
 *
 * Has no client-only code: usable from Server and Client Components.
 */
export function ProjectCard({
  project,
  locale,
  labels,
  presentLabel,
  headingLevel: Heading = "h2",
}: ProjectCardProps) {
  const organization = getProjectOrganization(project, locale);

  return (
    <Card className="relative h-full gap-3 hover:shadow-md has-focus-visible:shadow-md motion-safe:transition-shadow">
      <div className="flex flex-wrap items-center gap-2">
        <ProjectTypeBadge type={project.type} labels={labels.types} />
        <p className="text-sm text-muted">
          {formatDateRange(
            project.startDate,
            project.endDate,
            locale,
            presentLabel,
          )}
        </p>
      </div>
      <Heading className="text-xl font-semibold">
        <Link
          href={routes.project(locale, project.slug)}
          className="rounded-sm underline-offset-4 after:absolute after:inset-0 after:rounded-xl hover:underline"
        >
          {localize(project.title, locale)}
        </Link>
      </Heading>
      {organization && (
        <p className="text-sm font-medium text-muted">{organization}</p>
      )}
      <p>{localize(project.summary, locale)}</p>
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

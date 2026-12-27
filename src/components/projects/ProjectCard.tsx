import Link from "next/link";
import { ViewTransition } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/cn";
import { formatDateRange } from "@/lib/format";
import { interpolate, localize } from "@/lib/i18n";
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
import { pillStyles } from "@/components/ui/text-styles";
import { ProjectTypeBadge } from "./ProjectTypeBadge";
import { ProjectVideoDialog } from "./ProjectVideoDialog";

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
  /** Show the project summary paragraph (default `true`); hidden on compact lists such as the home page. */
  showSummary?: boolean;
};

/** Decorative stripe color of each project type. */
const stripeClasses: Record<ProjectType, string> = {
  professional: "bg-professional-ink",
  academic: "bg-academic-ink",
  personal: "bg-personal-ink",
};

/**
 * Summary card of a project: type, organization, period, summary (optional) and
 * technologies.
 *
 * The title is the only link; it is stretched over the whole card
 * (`after:absolute`) so the card is clickable without adding a second,
 * redundant link for screen reader users.
 *
 * Visual details (all decorative): a left bar colored by project type that
 * grows on hover (echoing the résumé's section bars), a pointer-following glow (`data-spotlight`), a lift on
 * hover or keyboard focus, and a title that morphs into the project page
 * heading during navigation (shared view transition).
 *
 * When the project has a demo video, a mini browser window at the top of the
 * card previews it (muted, on hover or focus) and opens the full video in a
 * modal window ({@link ProjectVideoDialog}) without leaving the list.
 *
 * Usable from Server and Client Components (the video window is its own
 * Client Component).
 */
export function ProjectCard({
  project,
  locale,
  labels,
  presentLabel,
  headingLevel: Heading = "h2",
  position,
  showSummary = true,
}: ProjectCardProps) {
  const organization = getProjectOrganization(project, locale);
  const title = localize(project.title, locale);

  return (
    <Card
      data-spotlight
      className="group relative h-full gap-4 overflow-hidden pl-8 hover:border-control-border has-focus-visible:border-control-border motion-safe:transition-[transform,border-color,box-shadow] motion-safe:duration-card motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-[0_24px_48px_-24px_color-mix(in_oklab,var(--color-accent)_35%,transparent)] motion-safe:has-focus-visible:-translate-y-1"
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-y-0 left-0 w-1.5 origin-top scale-y-[0.3] motion-safe:transition-transform motion-safe:duration-card motion-safe:group-hover:scale-y-100",
          stripeClasses[project.type],
        )}
      />
      {project.video && (
        <ProjectVideoDialog
          video={project.video}
          title={title}
          locale={locale}
          labels={{
            trigger: labels.card.demo,
            triggerLabel: interpolate(labels.card.demoLabel, { title }),
            close: labels.card.closeDemo,
            fallback: labels.detail.videoFallback,
            download: labels.detail.videoDownload,
          }}
        />
      )}
      <div className="flex items-center justify-between gap-2">
        <span
          aria-hidden="true"
          className="inline-flex items-center gap-2 text-sm font-black tracking-widest text-accent"
        >
          {position !== undefined && (
            <>
              <span className="size-2 bg-highlight" />
              {formatIndex(position)}
            </>
          )}
        </span>
        <span
          aria-hidden="true"
          className="inline-flex size-9 items-center justify-center rounded-full bg-tint text-tint-foreground group-hover:bg-accent group-hover:text-accent-foreground motion-safe:transition-[color,background-color,transform] motion-safe:duration-card motion-safe:group-hover:rotate-45"
        >
          <Icon name="arrowUpRight" />
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <ProjectTypeBadge type={project.type} labels={labels.types} />
        <p className={pillStyles}>
          {formatDateRange(
            project.startDate,
            project.endDate,
            locale,
            presentLabel,
          )}
        </p>
      </div>
      <Heading className="font-display text-xl leading-tight font-black tracking-wide uppercase">
        <Link
          href={routes.project(locale, project.slug)}
          className="rounded-sm group-hover:text-accent after:absolute after:inset-0 after:rounded-card motion-safe:transition-colors"
        >
          <ViewTransition
            name={projectTitleTransitionName(project.slug)}
            share="morph"
            default="none"
          >
            <span className="inline-block">{title}</span>
          </ViewTransition>
        </Link>
      </Heading>
      {organization && (
        <p className="-mt-2 text-sm font-bold text-muted">{organization}</p>
      )}
      {showSummary && (
        <p className="text-muted">{localize(project.summary, locale)}</p>
      )}
      <ul
        aria-label={labels.card.technologiesLabel}
        className="mt-auto flex flex-wrap gap-2 border-t border-border pt-4"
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

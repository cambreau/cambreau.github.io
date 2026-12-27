import { ViewTransition } from "react";
import { projectTitleTransitionName } from "@/lib/projects";

/** Props of {@link ProjectTitleTransition}. */
export type ProjectTitleTransitionProps = {
  /** Slug of the project, which identifies the transition. */
  slug: string;
  /** Translated project title. */
  title: string;
};

/**
 * Project title that morphs between its card and the project page during
 * navigation. Both places must render this component for the same slug.
 *
 * @param props See {@link ProjectTitleTransitionProps}.
 * @returns The title inside a named `ViewTransition`.
 */
export function ProjectTitleTransition({
  slug,
  title,
}: ProjectTitleTransitionProps) {
  return (
    <ViewTransition
      name={projectTitleTransitionName(slug)}
      share="morph"
      default="none"
    >
      <span className="inline-block">{title}</span>
    </ViewTransition>
  );
}

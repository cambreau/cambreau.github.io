import type { Dictionary } from "@/i18n/dictionaries";
import type { ProjectType } from "@/types/project";
import { Badge } from "@/components/ui/Badge";

/** Props of {@link ProjectTypeBadge}. */
export type ProjectTypeBadgeProps = {
  /** Project type to display. */
  type: ProjectType;
  /** Translated type names (`dictionary.projects.types`). */
  labels: Dictionary["projects"]["types"];
  /** Extra classes. */
  className?: string;
};

/**
 * Colored badge showing the type of a project (professional, academic, personal).
 *
 * @param props See {@link ProjectTypeBadgeProps}.
 * @returns A {@link Badge} with the translated type.
 */
export function ProjectTypeBadge({
  type,
  labels,
  className,
}: ProjectTypeBadgeProps) {
  return (
    <Badge tone={type} className={className}>
      {labels[type]}
    </Badge>
  );
}

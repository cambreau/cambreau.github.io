import { cn } from "@/lib/cn";
import { Badge } from "@/components/ui/Badge";

/** Props of {@link TechnologyList}. */
export type TechnologyListProps = {
  /** Technology names, in display order. */
  technologies: readonly string[];
  /** Translated accessible name, when no visible label introduces the list. */
  label?: string;
  /** Extra classes for the `<ul>` element. */
  className?: string;
};

/**
 * Technologies of a project, as a list of badges.
 *
 * @param props See {@link TechnologyListProps}.
 * @returns A `<ul>` with one badge per technology.
 */
export function TechnologyList({
  technologies,
  label,
  className,
}: TechnologyListProps) {
  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {technologies.map((technology) => (
        <li key={technology}>
          <Badge>{technology}</Badge>
        </li>
      ))}
    </ul>
  );
}

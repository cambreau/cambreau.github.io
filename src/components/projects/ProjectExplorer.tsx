"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/cn";
import {
  filterProjects,
  getCompanies,
  getProjectTypes,
  getSchools,
  getTechnologies,
  hasActiveFilters,
  parseProjectFilters,
  serializeProjectFilters,
  type ProjectFilters,
} from "@/lib/projects";
import type { Project, ProjectType } from "@/types/project";
import { Button } from "@/components/ui/Button";
import { SelectField } from "@/components/ui/SelectField";
import { staggerStyle } from "@/lib/motion";
import { ProjectGrid } from "./ProjectGrid";
import { ResultCount } from "./ResultCount";

/** Decorative dot color of each type filter ("all" uses the accent). */
const typeDotClasses: Record<ProjectType | "all", string> = {
  all: "bg-accent",
  professional: "bg-professional-ink",
  academic: "bg-academic-ink",
  personal: "bg-personal-ink",
};

/** Props of {@link ProjectExplorer}. */
export type ProjectExplorerProps = {
  /** Every project, already sorted. */
  projects: Project[];
  /** Display locale. */
  locale: Locale;
  /** Translated project copy (`dictionary.projects`). */
  labels: Dictionary["projects"];
  /** Translated label of an ongoing period (`dictionary.common.present`). */
  presentLabel: string;
};

/**
 * Filterable project list: filters, live result count and grid.
 *
 * The filters live in the URL query string (`?type=academic`), so a
 * filtered view can be shared and survives a page reload. The URL is
 * updated with `history.replaceState` (no new history entry per click),
 * which Next.js syncs with `useSearchParams`.
 *
 * Accessibility:
 * - type filters are toggle buttons (`aria-pressed`) grouped in a
 *   `<fieldset>` with a `<legend>`;
 * - list filters are labelled native `<select>` elements;
 * - the result count is a `role="status"` live region, announced after
 *   each change without moving focus.
 *
 * Must be rendered inside `<Suspense>` (it reads `useSearchParams`).
 *
 * **Accepted impurity:** the URL is the source of truth of the filters, so it
 * has to be read (`usePathname`, `useSearchParams`) and written
 * (`history.replaceState`, in event handlers only). Parsing, filtering and
 * serializing are pure functions of `src/lib/projects.ts`.
 *
 * @param props See {@link ProjectExplorerProps}.
 * @returns The filters, the live result count and the grid (omitted when
 *   nothing matches).
 */
export function ProjectExplorer({
  projects,
  locale,
  labels,
  presentLabel,
}: ProjectExplorerProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { filters: filterLabels } = labels;

  const options = useMemo(
    () => ({
      companies: getCompanies(projects, locale),
      schools: getSchools(projects, locale),
      technologies: getTechnologies(projects, locale),
    }),
    [projects, locale],
  );
  const filters = parseProjectFilters(searchParams, options);
  const visibleProjects = filterProjects(projects, filters);

  /**
   * Writes new filters to the URL, which re-renders the component. This is
   * the only side effect of the explorer.
   *
   * @param next Filters to write; they replace the current ones.
   */
  const applyFilters = (next: ProjectFilters) => {
    window.history.replaceState(
      null,
      "",
      `${pathname}${serializeProjectFilters(next)}`,
    );
  };

  /**
   * Selects a type; company and school filters depend on it, so they reset.
   *
   * @param type Type to show, or `undefined` for every type.
   */
  const selectType = (type: ProjectType | undefined) => {
    applyFilters({ type, technology: filters.technology });
  };

  const typeButtons: { type: ProjectType | undefined; label: string }[] = [
    { type: undefined, label: filterLabels.all },
    ...getProjectTypes(projects).map((type) => ({
      type,
      label: labels.types[type],
    })),
  ];

  return (
    <>
      <div
        role="group"
        aria-label={filterLabels.label}
        className="mb-10 flex flex-col gap-6 rounded-card accent-bar bg-tint/60 p-4 stagger motion-safe:animate-rise sm:p-6"
        style={staggerStyle(2)}
      >
        <fieldset>
          <legend className="mb-3 eyebrow">{filterLabels.typeLegend}</legend>
          <div className="flex flex-wrap gap-2">
            {typeButtons.map(({ type, label }) => {
              const isPressed = filters.type === type;
              return (
                <Button
                  key={type ?? "all"}
                  size="sm"
                  variant={isPressed ? "primary" : "secondary"}
                  aria-pressed={isPressed}
                  onClick={() => selectType(type)}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "size-2 rounded-full",
                      isPressed
                        ? "bg-accent-foreground"
                        : typeDotClasses[type ?? "all"],
                    )}
                  />
                  {label}
                </Button>
              );
            })}
          </div>
        </fieldset>

        <div className="flex flex-wrap items-end gap-4">
          {filters.type === "professional" && options.companies.length > 0 && (
            <SelectField
              label={filterLabels.companyLabel}
              value={filters.company ?? ""}
              onChange={(event) =>
                applyFilters({
                  ...filters,
                  company: event.target.value || undefined,
                })
              }
              options={[
                { value: "", label: filterLabels.allCompanies },
                ...options.companies.map((value) => ({ value, label: value })),
              ]}
              className="min-w-56"
            />
          )}
          {filters.type === "academic" && options.schools.length > 0 && (
            <SelectField
              label={filterLabels.schoolLabel}
              value={filters.school ?? ""}
              onChange={(event) =>
                applyFilters({
                  ...filters,
                  school: event.target.value || undefined,
                })
              }
              options={[
                { value: "", label: filterLabels.allSchools },
                ...options.schools.map((value) => ({ value, label: value })),
              ]}
              className="min-w-56"
            />
          )}
          <SelectField
            label={filterLabels.technologyLabel}
            value={filters.technology ?? ""}
            onChange={(event) =>
              applyFilters({
                ...filters,
                technology: event.target.value || undefined,
              })
            }
            options={[
              { value: "", label: filterLabels.allTechnologies },
              ...options.technologies.map((value) => ({ value, label: value })),
            ]}
            className="min-w-56"
          />
          {hasActiveFilters(filters) && (
            <Button variant="ghost" size="sm" onClick={() => applyFilters({})}>
              {filterLabels.reset}
            </Button>
          )}
        </div>
      </div>

      <ResultCount
        count={visibleProjects.length}
        locale={locale}
        forms={labels.results}
        live
      />

      {visibleProjects.length > 0 && (
        <ProjectGrid
          projects={visibleProjects}
          locale={locale}
          labels={labels}
          presentLabel={presentLabel}
          entrance="load"
        />
      )}
    </>
  );
}

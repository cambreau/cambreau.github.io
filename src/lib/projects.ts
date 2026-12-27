/**
 * @file Pure helpers to sort, filter and describe projects.
 *
 * Every function takes the project list as a parameter (no import of the
 * content) so it can be tested with fixtures and reused on any subset.
 */

import { intlLocales, type Locale } from "@/i18n/config";
import { localize } from "@/lib/i18n";
import type { Project, ProjectType } from "@/types/project";

/** Every project type, in display order (filters, badges). */
export const PROJECT_TYPES = [
  "professional",
  "academic",
  "personal",
] as const satisfies readonly ProjectType[];

/**
 * Active project filters. An omitted field means "no filter" on that
 * criterion.
 */
export type ProjectFilters = {
  /** Keep only this project type. */
  type?: ProjectType;
  /** Keep only the projects of this company (professional projects). */
  company?: string;
  /** Keep only the projects of this school (academic projects). */
  school?: string;
  /** Keep only the projects using this technology. */
  technology?: string;
};

/** Names of the URL query parameters that store the filters. */
export const FILTER_PARAMS = {
  type: "type",
  company: "company",
  school: "school",
  technology: "technology",
} as const satisfies Record<keyof ProjectFilters, string>;

/** Minimal read-only interface of `URLSearchParams`, for testability. */
export type SearchParamsReader = {
  /** Returns the first value of a parameter, or `null`. */
  get(name: string): string | null;
};

/**
 * Tells whether a string is a valid project type.
 *
 * @param value String to check (e.g. a URL parameter).
 * @returns `true` when `value` is a {@link ProjectType}.
 */
export function isProjectType(value: unknown): value is ProjectType {
  return (PROJECT_TYPES as readonly unknown[]).includes(value);
}

/**
 * Describes where a project was made: the company for a professional
 * project, "school — program" for an academic one.
 *
 * @param project Project to describe.
 * @param locale Display locale (for the program name).
 * @returns The organization text, or `undefined` for a personal project.
 *
 * @example
 * getProjectOrganization(academicProject, "en"); // "Some College — Web Development"
 */
export function getProjectOrganization(
  project: Project,
  locale: Locale,
): string | undefined {
  switch (project.type) {
    case "professional":
      return project.company;
    case "academic":
      return `${project.school} — ${localize(project.program, locale)}`;
    case "personal":
      return undefined;
  }
}

/**
 * Sorts projects from most recent to oldest: ongoing projects first, then by
 * end date, then by start date. Does not mutate the input.
 *
 * ISO dates (`YYYY-MM` or `YYYY-MM-DD`) are compared as strings, which
 * matches chronological order.
 *
 * @param projects Projects to sort.
 * @returns A new sorted array.
 */
export function sortProjects(projects: readonly Project[]): Project[] {
  const ONGOING = "9999";
  return [...projects].sort(
    (a, b) =>
      (b.endDate ?? ONGOING).localeCompare(a.endDate ?? ONGOING) ||
      b.startDate.localeCompare(a.startDate),
  );
}

/**
 * Finds a project by its slug.
 *
 * @param projects Projects to search.
 * @param slug Identifier from the URL.
 * @returns The matching project, or `undefined`.
 */
export function findProjectBySlug(
  projects: readonly Project[],
  slug: string,
): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/**
 * Keeps the projects that have a demo video, highlighted on the home page.
 *
 * @param projects Projects to filter.
 * @param limit Maximum number of projects returned (default: all).
 * @returns The projects with a demo video, in their original order.
 */
export function getProjectsWithDemo(
  projects: readonly Project[],
  limit?: number,
): Project[] {
  return projects
    .filter((project) => project.video !== undefined)
    .slice(0, limit);
}

/**
 * Applies the filters to a project list. All active criteria must match.
 *
 * @param projects Projects to filter.
 * @param filters Active filters.
 * @returns The matching projects, in their original order.
 *
 * @example
 * filterProjects(projects, { type: "academic", school: "Collège Maisonneuve" });
 */
export function filterProjects(
  projects: readonly Project[],
  { type, company, school, technology }: ProjectFilters,
): Project[] {
  return projects.filter(
    (project) =>
      (!type || project.type === type) &&
      (!company ||
        (project.type === "professional" && project.company === company)) &&
      (!school || (project.type === "academic" && project.school === school)) &&
      (!technology || project.technologies.includes(technology)),
  );
}

/**
 * Removes duplicates and sorts strings alphabetically, ignoring case and
 * accents.
 *
 * @param values Values to process.
 * @param locale Locale whose alphabetical order applies.
 * @returns Unique sorted values.
 */
function uniqueSorted(values: Iterable<string>, locale: Locale): string[] {
  return [...new Set(values)].sort((a, b) =>
    a.localeCompare(b, intlLocales[locale], { sensitivity: "base" }),
  );
}

/**
 * Lists the companies of the professional projects.
 *
 * @param projects Projects to inspect.
 * @param locale Locale whose alphabetical order applies.
 * @returns Unique company names, sorted alphabetically.
 */
export function getCompanies(
  projects: readonly Project[],
  locale: Locale,
): string[] {
  return uniqueSorted(
    projects.flatMap((project) =>
      project.type === "professional" ? [project.company] : [],
    ),
    locale,
  );
}

/**
 * Lists the schools of the academic projects.
 *
 * @param projects Projects to inspect.
 * @param locale Locale whose alphabetical order applies.
 * @returns Unique school names, sorted alphabetically.
 */
export function getSchools(
  projects: readonly Project[],
  locale: Locale,
): string[] {
  return uniqueSorted(
    projects.flatMap((project) =>
      project.type === "academic" ? [project.school] : [],
    ),
    locale,
  );
}

/**
 * Lists the project types that have at least one project, so filters never
 * offer a type with no results.
 *
 * @param projects Projects to inspect.
 * @returns Types present in `projects`, in {@link PROJECT_TYPES} order.
 */
export function getProjectTypes(projects: readonly Project[]): ProjectType[] {
  const present = new Set(projects.map((project) => project.type));
  return PROJECT_TYPES.filter((type) => present.has(type));
}

/**
 * Lists every technology used across the projects.
 *
 * @param projects Projects to inspect.
 * @param locale Locale whose alphabetical order applies.
 * @returns Unique technologies, sorted alphabetically.
 */
export function getTechnologies(
  projects: readonly Project[],
  locale: Locale,
): string[] {
  return uniqueSorted(
    projects.flatMap((project) => project.technologies),
    locale,
  );
}

/**
 * Reads the filters from URL query parameters and validates them.
 *
 * - an unknown `type` is ignored;
 * - `company` is kept only with `type=professional`, `school` only with
 *   `type=academic` (those filters depend on the type);
 * - a value absent from `options` is ignored, so a stale shared link never
 *   leaves an invisible filter active.
 *
 * @param params URL query parameters.
 * @param options Values allowed for each list filter.
 * @returns The valid filters.
 */
export function parseProjectFilters(
  params: SearchParamsReader,
  options: { companies: string[]; schools: string[]; technologies: string[] },
): ProjectFilters {
  const filters: ProjectFilters = {};
  /**
   * Reads a query parameter and validates its value.
   *
   * @param name Query parameter name.
   * @param allowed Accepted values.
   * @returns The value, or `undefined` when it is missing or not allowed.
   */
  const read = (name: string, allowed: string[]): string | undefined => {
    const value = params.get(name);
    return value && allowed.includes(value) ? value : undefined;
  };

  const type = params.get(FILTER_PARAMS.type);
  if (isProjectType(type)) filters.type = type;

  const company = read(FILTER_PARAMS.company, options.companies);
  if (company && filters.type === "professional") filters.company = company;

  const school = read(FILTER_PARAMS.school, options.schools);
  if (school && filters.type === "academic") filters.school = school;

  const technology = read(FILTER_PARAMS.technology, options.technologies);
  if (technology) filters.technology = technology;

  return filters;
}

/**
 * Writes the filters as a URL query string, in a stable order.
 *
 * @param filters Active filters.
 * @returns The query string with its leading `?`, or `""` when no filter is
 * active.
 *
 * @example
 * serializeProjectFilters({ type: "academic" }); // "?type=academic"
 */
export function serializeProjectFilters(filters: ProjectFilters): string {
  const params = new URLSearchParams();
  for (const key of Object.keys(FILTER_PARAMS) as (keyof ProjectFilters)[]) {
    const value = filters[key];
    if (value) params.set(FILTER_PARAMS[key], value);
  }
  const query = params.toString();
  return query ? `?${query}` : "";
}

/**
 * Tells whether at least one filter is active.
 *
 * @param filters Filters to check.
 * @returns `true` when a criterion is set.
 */
export function hasActiveFilters(filters: ProjectFilters): boolean {
  return Object.values(filters).some(Boolean);
}

/**
 * Name of the shared view transition that morphs a project title from its
 * card to the heading of its page. Must be identical on both sides.
 *
 * @param slug - Project slug.
 * @returns A view transition name unique to the project.
 */
export function projectTitleTransitionName(slug: string): string {
  return `project-title-${slug}`;
}

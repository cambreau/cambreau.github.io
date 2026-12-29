import { describe, expect, it } from "vitest";
import type { Project } from "@/types/project";
import {
  filterProjects,
  findProjectBySlug,
  getCompanies,
  getProjectOrganization,
  getProjectsWithDemo,
  getProjectTypes,
  getSchools,
  getTechnologies,
  hasActiveFilters,
  isProjectType,
  parseProjectFilters,
  serializeProjectFilters,
  sortProjects,
  projectTitleTransitionName,
  type SearchParamsReader,
} from "./projects";

/** Localized placeholder text for fixtures. */
const text = { fr: "Texte", en: "Text" };

const demoVideo = {
  src: "/videos/demo.mp4",
  title: text,
  width: 1440,
  height: 900,
};

const shared = {
  title: text,
  summary: text,
  description: { fr: ["Texte"], en: ["Text"] },
};

const professional: Project = {
  ...shared,
  slug: "pro",
  type: "professional",
  company: "Acme",
  technologies: ["React", "TypeScript"],
  startDate: "2023-01",
  endDate: "2024-06",
  video: demoVideo,
};

const ongoing: Project = {
  ...shared,
  slug: "ongoing",
  type: "professional",
  company: "Beta",
  technologies: ["Next.js"],
  startDate: "2024-09",
};

const academic: Project = {
  ...shared,
  slug: "school",
  type: "academic",
  school: "École A",
  program: text,
  technologies: ["PHP", "React"],
  startDate: "2022-01",
  endDate: "2022-05",
  video: demoVideo,
};

const personal: Project = {
  ...shared,
  slug: "side",
  type: "personal",
  technologies: ["astro"],
  startDate: "2024-01",
  endDate: "2024-06",
};

const all = [professional, ongoing, academic, personal];

/** Builds a `SearchParamsReader` from a query string. */
const query = (search: string): SearchParamsReader =>
  new URLSearchParams(search);

const options = {
  companies: getCompanies(all, "fr"),
  schools: getSchools(all, "fr"),
  technologies: getTechnologies(all, "fr"),
};

describe("isProjectType", () => {
  it("accepts known types only", () => {
    expect(isProjectType("academic")).toBe(true);
    expect(isProjectType("other")).toBe(false);
    expect(isProjectType(null)).toBe(false);
  });
});

describe("sortProjects", () => {
  it("puts ongoing projects first, then sorts by end and start date", () => {
    expect(sortProjects(all).map((project) => project.slug)).toEqual([
      "ongoing",
      "side",
      "pro",
      "school",
    ]);
  });

  it("does not mutate the input", () => {
    const input = [academic, ongoing];
    sortProjects(input);
    expect(input).toEqual([academic, ongoing]);
  });
});

describe("findProjectBySlug", () => {
  it("returns the matching project or undefined", () => {
    expect(findProjectBySlug(all, "side")).toBe(personal);
    expect(findProjectBySlug(all, "missing")).toBeUndefined();
  });
});

describe("getProjectsWithDemo", () => {
  it("keeps every project with a demo video", () => {
    expect(getProjectsWithDemo(all)).toEqual([professional, academic]);
  });

  it("respects the limit", () => {
    expect(getProjectsWithDemo(all, 1)).toEqual([professional]);
  });
});

describe("filterProjects", () => {
  it("returns every project without filters", () => {
    expect(filterProjects(all, {})).toEqual(all);
  });

  it("filters by type", () => {
    expect(filterProjects(all, { type: "professional" })).toEqual([
      professional,
      ongoing,
    ]);
  });

  it("filters by company and school", () => {
    expect(filterProjects(all, { company: "Acme" })).toEqual([professional]);
    expect(filterProjects(all, { school: "École A" })).toEqual([academic]);
  });

  it("combines criteria", () => {
    expect(
      filterProjects(all, { type: "academic", technology: "React" }),
    ).toEqual([academic]);
    expect(
      filterProjects(all, { type: "personal", technology: "React" }),
    ).toEqual([]);
  });
});

describe("option lists", () => {
  it("lists unique values sorted alphabetically, ignoring case", () => {
    expect(getCompanies(all, "fr")).toEqual(["Acme", "Beta"]);
    expect(getSchools(all, "fr")).toEqual(["École A"]);
    expect(getTechnologies(all, "fr")).toEqual([
      "astro",
      "Next.js",
      "PHP",
      "React",
      "TypeScript",
    ]);
  });
});

describe("parseProjectFilters", () => {
  it("reads valid filters", () => {
    expect(
      parseProjectFilters(
        query("type=professional&company=Acme&technology=React"),
        options,
      ),
    ).toEqual({ type: "professional", company: "Acme", technology: "React" });
  });

  it("ignores unknown types and values", () => {
    expect(
      parseProjectFilters(query("type=nope&technology=Cobol"), options),
    ).toEqual({});
  });

  it("drops company and school filters that do not match the type", () => {
    expect(
      parseProjectFilters(query("type=academic&company=Acme"), options),
    ).toEqual({ type: "academic" });
    expect(parseProjectFilters(query("school=École A"), options)).toEqual({});
  });
});

describe("serializeProjectFilters", () => {
  it("writes active filters in a stable order", () => {
    expect(
      serializeProjectFilters({ technology: "React", type: "academic" }),
    ).toBe("?type=academic&technology=React");
  });

  it("returns an empty string without filters", () => {
    expect(serializeProjectFilters({})).toBe("");
  });

  it("round-trips through parseProjectFilters", () => {
    const filters = { type: "academic", school: "École A" } as const;
    expect(
      parseProjectFilters(query(serializeProjectFilters(filters)), options),
    ).toEqual(filters);
  });
});

describe("hasActiveFilters", () => {
  it("detects at least one criterion", () => {
    expect(hasActiveFilters({})).toBe(false);
    expect(hasActiveFilters({ technology: "React" })).toBe(true);
  });
});

describe("getProjectOrganization", () => {
  it("describes the company or the school and program", () => {
    expect(getProjectOrganization(professional, "fr")).toBe("Acme");
    expect(getProjectOrganization(academic, "en")).toBe("École A — Text");
    expect(getProjectOrganization(personal, "en")).toBeUndefined();
  });
});

describe("projectTitleTransitionName", () => {
  it("builds a name unique to the project", () => {
    expect(projectTitleTransitionName("recipe-finder")).toBe(
      "project-title-recipe-finder",
    );
  });
});

describe("getProjectTypes", () => {
  it("lists present types in the canonical order", () => {
    expect(getProjectTypes([personal, academic, professional])).toEqual([
      "professional",
      "academic",
      "personal",
    ]);
  });

  it("omits types without projects", () => {
    expect(getProjectTypes([academic, ongoing])).toEqual([
      "professional",
      "academic",
    ]);
    expect(getProjectTypes([])).toEqual([]);
  });
});

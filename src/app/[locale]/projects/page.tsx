import type { Metadata } from "next";
import { Suspense } from "react";
import { ProjectExplorer } from "@/components/projects/ProjectExplorer";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { ResultCount } from "@/components/projects/ResultCount";
import { Section } from "@/components/ui/Section";
import { projects } from "@/content/projects";
import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/i18n/server";
import { routes } from "@/lib/routes";
import { buildAlternates } from "@/lib/seo";
import { PageTransition } from "@/components/layout/PageTransition";

/**
 * Metadata of the project list.
 *
 * @param props.params Route params containing the locale.
 * @returns Translated title, description and alternate URLs.
 */
export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { projects: labels } = getDictionary(locale);
  return {
    title: labels.title,
    description: labels.intro,
    alternates: buildAlternates(routes.projects, locale),
  };
}

/**
 * Project list with filters.
 *
 * The filters read the URL query string, which only exists in the browser
 * for a static site. Until the filters load (or without JavaScript), the
 * `<Suspense>` fallback shows every project, so the content is always in the
 * static HTML.
 *
 * @param props.params Route params containing the locale.
 * @returns The project list page content.
 */
export default async function ProjectsPage({
  params,
}: PageProps<"/[locale]/projects">) {
  const locale = await resolveLocale(params);
  const { projects: labels, common } = getDictionary(locale);

  return (
    <PageTransition>
      <Section
        headingId="projects-title"
        headingLevel="h1"
        title={labels.title}
        intro={labels.intro}
      >
        <Suspense
          fallback={
            <>
              <ResultCount
                count={projects.length}
                locale={locale}
                forms={labels.results}
              />
              <ProjectGrid
                projects={projects}
                locale={locale}
                labels={labels}
                presentLabel={common.present}
              />
            </>
          }
        >
          <ProjectExplorer
            projects={projects}
            locale={locale}
            labels={labels}
            presentLabel={common.present}
          />
        </Suspense>
      </Section>
    </PageTransition>
  );
}

import type { Metadata } from "next";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { RecommendationList } from "@/components/recommendations/RecommendationList";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { buttonStyles } from "@/components/ui/button-styles";
import { Container } from "@/components/ui/Container";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { recommendations } from "@/content/recommendations";
import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/i18n/server";
import { localize } from "@/lib/i18n";
import { getFeaturedProjects } from "@/lib/projects";
import { routes } from "@/lib/routes";
import { buildAlternates } from "@/lib/seo";

/** Number of recommendations shown on the home page. */
const HOME_RECOMMENDATION_COUNT = 2;

/**
 * Metadata of the home page.
 *
 * @param props.params Route params containing the locale.
 * @returns Alternate URLs (title and description come from the layout).
 */
export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return { alternates: buildAlternates(routes.home, locale) };
}

/**
 * Home page: introduction with calls to action, featured projects and
 * recommendation excerpts.
 *
 * @param props.params Route params containing the locale.
 */
export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = await resolveLocale(params);
  const dictionary = getDictionary(locale);
  const { home, common } = dictionary;
  const featuredProjects = getFeaturedProjects(projects);
  const latestRecommendations = recommendations.slice(
    0,
    HOME_RECOMMENDATION_COUNT,
  );

  return (
    <>
      <Container className="py-16 sm:py-24">
        <p className="text-lg text-muted">{home.greeting}</p>
        <h1 className="mt-1 text-4xl font-bold tracking-tight sm:text-5xl">
          {profile.name}
        </h1>
        <p className="mt-3 text-xl font-medium sm:text-2xl">
          {localize(profile.role, locale)}
        </p>
        <p className="mt-6 max-w-2xl text-lg text-muted">
          {localize(profile.intro, locale)}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={routes.projects(locale)}>
            {home.projectsCta}
            <Icon name="arrowRight" />
          </ButtonLink>
          {profile.email ? (
            <a
              href={`mailto:${profile.email}`}
              className={buttonStyles({ variant: "secondary" })}
            >
              {home.contactCta}
            </a>
          ) : (
            <ExternalLink
              href={profile.linkedinUrl}
              newTabHint={common.externalLinkHint}
              className={buttonStyles({ variant: "secondary" })}
            >
              {home.contactCta}
            </ExternalLink>
          )}
        </div>
      </Container>

      {featuredProjects.length > 0 && (
        <Section
          headingId="featured-projects"
          title={home.featuredTitle}
          className="border-t border-border"
          action={
            <ButtonLink href={routes.projects(locale)} variant="ghost">
              {home.featuredCta}
              <Icon name="arrowRight" />
            </ButtonLink>
          }
        >
          <ProjectGrid
            projects={featuredProjects}
            locale={locale}
            labels={dictionary.projects}
            presentLabel={common.present}
            headingLevel="h3"
          />
        </Section>
      )}

      {latestRecommendations.length > 0 && (
        <Section
          headingId="home-recommendations"
          title={home.recommendationsTitle}
          className="border-t border-border"
          action={
            <ButtonLink href={routes.recommendations(locale)} variant="ghost">
              {home.recommendationsCta}
              <Icon name="arrowRight" />
            </ButtonLink>
          }
        >
          <RecommendationList
            recommendations={latestRecommendations}
            locale={locale}
            labels={dictionary.recommendations}
            newTabHint={common.externalLinkHint}
            excerpt
          />
        </Section>
      )}
    </>
  );
}

import type { Metadata } from "next";
import { HeroStats, type HeroStat } from "@/components/home/HeroStats";
import { ContactLink } from "@/components/layout/ContactLink";
import { PageTransition } from "@/components/layout/PageTransition";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { RecommendationList } from "@/components/recommendations/RecommendationList";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { recommendations } from "@/content/recommendations";
import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/i18n/server";
import { localize, pluralize } from "@/lib/i18n";
import { staggerStyle } from "@/lib/motion";
import { getFeaturedProjects, getTechnologies } from "@/lib/projects";
import { routes } from "@/lib/routes";
import { buildAlternates } from "@/lib/seo";

/** Number of recommendations shown on the home page. */
const HOME_RECOMMENDATION_COUNT = 2;

/** `id` of the hero heading, referenced by `aria-labelledby`. */
const HERO_HEADING_ID = "hero-title";

/** `id` of the contact band heading, referenced by `aria-labelledby`. */
const CONTACT_HEADING_ID = "contact-title";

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
 * Home page: animated hero with key figures, featured projects,
 * recommendation excerpts and a contact band.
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

  const stats: HeroStat[] = [
    { id: "projects", value: projects.length, forms: home.stats.projects },
    {
      id: "recommendations",
      value: recommendations.length,
      forms: home.stats.recommendations,
    },
    {
      id: "technologies",
      value: getTechnologies(projects).length,
      forms: home.stats.technologies,
    },
  ].map(({ id, value, forms }) => ({
    id,
    value,
    label: pluralize(locale, value, forms),
  }));

  return (
    <PageTransition>
      <section
        aria-labelledby={HERO_HEADING_ID}
        data-spotlight
        className="relative overflow-hidden [--spotlight-size:40rem]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 motion-safe:animate-fade"
        >
          <div className="absolute -top-32 -left-24 size-120 rounded-full bg-accent/20 blur-3xl" />
          <div className="absolute top-24 -right-32 size-104 rounded-full bg-accent-glow/15 blur-3xl" />
        </div>

        <Container className="py-20 sm:py-28">
          <p
            className="flex items-center gap-3 font-mono text-sm text-muted stagger motion-safe:animate-rise"
            style={staggerStyle(0)}
          >
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-accent shadow-[0_0_0_4px] shadow-accent/20"
            />
            {home.greeting}
          </p>
          <h1
            id={HERO_HEADING_ID}
            className="mt-4 font-display text-5xl font-medium tracking-tight text-balance text-foreground stagger motion-safe:animate-rise sm:text-7xl lg:text-8xl"
            style={staggerStyle(1)}
          >
            {profile.name}
          </h1>
          <p
            className="mt-4 font-display text-2xl text-accent italic stagger motion-safe:animate-rise sm:text-3xl"
            style={staggerStyle(2)}
          >
            {localize(profile.role, locale)}
          </p>
          <p
            className="mt-6 max-w-2xl text-lg text-muted stagger motion-safe:animate-rise"
            style={staggerStyle(3)}
          >
            {localize(profile.intro, locale)}
          </p>
          <div
            className="mt-10 flex flex-wrap gap-3 stagger motion-safe:animate-rise"
            style={staggerStyle(4)}
          >
            <ButtonLink href={routes.projects(locale)}>
              {home.projectsCta}
              <Icon name="arrowRight" />
            </ButtonLink>
            <ContactLink
              variant="secondary"
              newTabHint={common.externalLinkHint}
            >
              {home.contactCta}
            </ContactLink>
          </div>

          <HeroStats stats={stats} startPosition={5} className="mt-16" />
        </Container>
      </section>

      {featuredProjects.length > 0 && (
        <Section
          headingId="featured-projects"
          index={1}
          title={home.featuredTitle}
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
          index={2}
          title={home.recommendationsTitle}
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

      <section aria-labelledby={CONTACT_HEADING_ID} className="py-16 sm:py-20">
        <Container>
          <div
            data-spotlight
            className="reveal relative overflow-hidden rounded-3xl border border-border bg-surface px-6 py-14 text-center sm:px-12"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -bottom-40 -z-10 mx-auto size-96 rounded-full bg-accent-glow/20 blur-3xl"
            />
            <h2
              id={CONTACT_HEADING_ID}
              className="mx-auto max-w-2xl font-display text-3xl font-medium tracking-tight text-foreground sm:text-5xl"
            >
              {home.contactTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
              {home.contactText}
            </p>
            <ContactLink newTabHint={common.externalLinkHint} className="mt-8">
              {home.contactCta}
            </ContactLink>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}

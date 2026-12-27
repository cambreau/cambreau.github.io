import type { Metadata } from "next";
import { HeroStats, type HeroStat } from "@/components/home/HeroStats";
import { ResumeLinks } from "@/components/home/ResumeLinks";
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
import { getProjectsWithDemo, getTechnologies } from "@/lib/projects";
import { previewList } from "@/lib/recommendations";
import { routes } from "@/lib/routes";
import { buildAlternates } from "@/lib/seo";

/** Number of recommendations shown on the home page. */
const HOME_RECOMMENDATION_COUNT = 4;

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
 * Home page: petrol hero card (styled after the résumé header) with key
 * figures, an "About me" section, the projects with a demo video, the latest recommendations (with a "See more"
 * link only when some are not shown) and a contact band.
 *
 * @param props.params Route params containing the locale.
 */
export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = await resolveLocale(params);
  const dictionary = getDictionary(locale);
  const { home, common } = dictionary;
  const featuredProjects = getProjectsWithDemo(projects);
  const recommendationPreview = previewList(
    recommendations,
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
      <section aria-labelledby={HERO_HEADING_ID} className="pt-8 sm:pt-12">
        <Container>
          <div
            data-spotlight
            className="relative overflow-hidden rounded-band bg-band px-6 py-14 text-band-foreground [--spotlight-size:36rem] [--spotlight-strength:6%] motion-safe:animate-wipe sm:px-12 sm:py-20"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-2/3 dot-grid [mask-image:linear-gradient(to_left,black,transparent)] text-band-foreground"
            />
            <p
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-6 -z-10 hidden -translate-y-1/2 font-mono text-[11rem] leading-none font-bold tracking-tighter text-band-highlight/90 select-none lg:block"
            >
              <span className="text-band-foreground/90">&lt;</span>/
              <span className="text-band-foreground/90">&gt;</span>
            </p>

            <p
              className="flex items-center gap-3 font-mono text-sm text-band-muted stagger motion-safe:animate-rise"
              style={staggerStyle(0)}
            >
              <span
                aria-hidden="true"
                className="size-2.5 rounded-sm bg-band-highlight"
              />
              {home.greeting}
            </p>
            <h1
              id={HERO_HEADING_ID}
              className="mt-5 font-display text-5xl font-black tracking-wide text-balance uppercase stagger motion-safe:animate-rise sm:text-7xl"
              style={staggerStyle(1)}
            >
              {profile.name}
            </h1>
            <p
              className="mt-3 text-2xl font-bold text-band-highlight stagger motion-safe:animate-rise sm:text-3xl"
              style={staggerStyle(2)}
            >
              {localize(profile.role, locale)}
            </p>
            <p
              className="mt-6 max-w-2xl text-lg text-band-muted stagger motion-safe:animate-rise"
              style={staggerStyle(3)}
            >
              {localize(profile.intro, locale)}
            </p>
            <div
              className="mt-10 flex flex-wrap gap-3 stagger motion-safe:animate-rise"
              style={staggerStyle(4)}
            >
              <ButtonLink href={routes.projects(locale)} variant="highlight">
                {home.projectsCta}
                <Icon name="arrowRight" />
              </ButtonLink>
              <ContactLink
                variant="secondary"
                newTabHint={common.externalLinkHint}
                className="border-band-foreground bg-transparent text-band-foreground hover:bg-band-foreground/10"
              >
                {home.contactCta}
              </ContactLink>
            </div>
          </div>

          <HeroStats stats={stats} startPosition={5} className="mt-6" />
        </Container>
      </section>

      <Section headingId="about" title={home.aboutTitle}>
        <div className="reveal max-w-3xl space-y-4 text-lg text-muted">
          {localize(profile.about, locale).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>

      {featuredProjects.length > 0 && (
        <Section
          headingId="featured-projects"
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
            showSummary={false}
          />
        </Section>
      )}

      {recommendationPreview.shown.length > 0 && (
        <Section
          headingId="home-recommendations"
          title={home.recommendationsTitle}
        >
          <RecommendationList
            recommendations={recommendationPreview.shown}
            locale={locale}
            labels={dictionary.recommendations}
            newTabHint={common.externalLinkHint}
          />
          {recommendationPreview.remaining > 0 && (
            <div className="mt-10 flex justify-center">
              <ButtonLink
                href={routes.recommendations(locale)}
                variant="secondary"
              >
                {home.recommendationsMore}
                <Icon name="arrowRight" />
              </ButtonLink>
            </div>
          )}
        </Section>
      )}

      <section aria-labelledby={CONTACT_HEADING_ID} className="py-16 sm:py-20">
        <Container>
          <div
            data-spotlight
            className="reveal relative overflow-hidden rounded-band bg-band px-6 py-14 text-center text-band-foreground [--spotlight-strength:6%] sm:px-12"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 dot-grid [mask-image:radial-gradient(circle_at_center,transparent_30%,black)] text-band-foreground"
            />
            <h2
              id={CONTACT_HEADING_ID}
              className="mx-auto max-w-2xl font-display text-3xl font-black tracking-wide uppercase sm:text-4xl"
            >
              {home.contactTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-band-muted">
              {home.contactText}
            </p>
            <ContactLink
              newTabHint={common.externalLinkHint}
              variant="highlight"
              className="mt-8"
            >
              {home.contactCta}
            </ContactLink>
            <ResumeLinks
              resumes={profile.resumes}
              locale={locale}
              intro={home.resumeIntro}
              labels={home.resumeLabels}
              newTabHint={common.externalLinkHint}
              className="mt-6"
            />
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}

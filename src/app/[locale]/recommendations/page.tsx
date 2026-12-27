import type { Metadata } from "next";
import { RecommendationList } from "@/components/recommendations/RecommendationList";
import { ExternalButtonLink } from "@/components/ui/ExternalButtonLink";
import { Section } from "@/components/ui/Section";
import { profile } from "@/content/profile";
import { recommendations } from "@/content/recommendations";
import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/i18n/server";
import { routes } from "@/lib/routes";
import { buildAlternates } from "@/lib/seo";
import { PageTransition } from "@/components/layout/PageTransition";

/**
 * Metadata of the recommendation list.
 *
 * @param props.params Route params containing the locale.
 * @returns Translated title, description and alternate URLs.
 */
export async function generateMetadata({
  params,
}: PageProps<"/[locale]/recommendations">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { recommendations: labels } = getDictionary(locale);
  return {
    title: labels.title,
    description: labels.intro,
    alternates: buildAlternates(routes.recommendations, locale),
  };
}

/**
 * Every LinkedIn recommendation, each linking to its author's profile, plus
 * a link to the Recommendations section of the LinkedIn profile.
 *
 * @param props.params Route params containing the locale.
 * @returns The recommendation page content.
 */
export default async function RecommendationsPage({
  params,
}: PageProps<"/[locale]/recommendations">) {
  const locale = await resolveLocale(params);
  const { recommendations: labels, common } = getDictionary(locale);

  return (
    <PageTransition>
      <Section
        headingId="recommendations-title"
        headingLevel="h1"
        title={labels.title}
        intro={labels.intro}
        action={
          <ExternalButtonLink
            href={profile.linkedinRecommendationsUrl}
            newTabHint={common.externalLinkHint}
          >
            {labels.seeAllOnLinkedIn}
          </ExternalButtonLink>
        }
      >
        <RecommendationList
          recommendations={recommendations}
          locale={locale}
          labels={labels}
          newTabHint={common.externalLinkHint}
        />
      </Section>
    </PageTransition>
  );
}

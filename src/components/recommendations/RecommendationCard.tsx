import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatFullDate } from "@/lib/format";
import { interpolate, localize } from "@/lib/i18n";
import { isTranslated } from "@/lib/recommendations";
import type { Recommendation } from "@/types/recommendation";
import { Card } from "@/components/ui/Card";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon } from "@/components/ui/Icon";

/** Props of {@link RecommendationCard}. */
export type RecommendationCardProps = {
  /** Recommendation to display. */
  recommendation: Recommendation;
  /** Display locale. */
  locale: Locale;
  /** Translated recommendation copy (`dictionary.recommendations`). */
  labels: Dictionary["recommendations"];
  /** Translated new tab hint (`dictionary.common.externalLinkHint`). */
  newTabHint: string;
  /** Show only the first paragraph (home page excerpt). */
  excerpt?: boolean;
};

/**
 * LinkedIn recommendation rendered as a quotation: `<figure>` with a
 * `<blockquote>` and a `<figcaption>` crediting the author.
 *
 * The author's name links to their LinkedIn profile; its accessible name
 * ("LinkedIn profile of …") contains the visible name (WCAG 2.5.3). When the
 * text is a translation, a notice says so.
 */
export function RecommendationCard({
  recommendation,
  locale,
  labels,
  newTabHint,
  excerpt = false,
}: RecommendationCardProps) {
  const paragraphs = localize(recommendation.text, locale);
  const shown = excerpt ? paragraphs.slice(0, 1) : paragraphs;
  const authorTitle = [
    localize(recommendation.authorTitle, locale),
    recommendation.company,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <Card as="figure" className="h-full gap-4">
      <Icon name="quote" className="size-6 text-accent" />
      <blockquote
        cite={recommendation.linkedinUrl}
        className="flex flex-col gap-3"
      >
        {shown.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </blockquote>
      {isTranslated(recommendation, locale) && (
        <p className="text-sm text-muted italic">
          {labels.translatedFrom[recommendation.originalLanguage]}
        </p>
      )}
      <figcaption className="mt-auto border-t border-border pt-4 text-sm">
        <ExternalLink
          href={recommendation.linkedinUrl}
          newTabHint={newTabHint}
          aria-label={interpolate(labels.authorProfileLabel, {
            name: recommendation.author,
          })}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-sm text-base font-semibold underline-offset-4 hover:underline"
        >
          {recommendation.author}
        </ExternalLink>
        <p className="text-muted">{authorTitle}</p>
        <p className="text-muted">
          {localize(recommendation.relation, locale)} ·{" "}
          <time dateTime={recommendation.date}>
            {formatFullDate(recommendation.date, locale)}
          </time>
        </p>
      </figcaption>
    </Card>
  );
}

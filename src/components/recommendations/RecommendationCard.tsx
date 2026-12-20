import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatFullDate } from "@/lib/format";
import { interpolate, localize } from "@/lib/i18n";
import { isTranslated } from "@/lib/recommendations";
import type { Recommendation } from "@/types/recommendation";
import { Card } from "@/components/ui/Card";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon } from "@/components/ui/Icon";
import { Monogram } from "@/components/ui/Monogram";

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
 *
 * Decorative details: a large quotation mark, a pointer-following glow
 * (`data-spotlight`) and a monogram avatar next to the author's name.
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
    <Card
      as="figure"
      data-spotlight
      className="relative h-full gap-5 overflow-hidden sm:p-8"
    >
      <Icon
        name="quote"
        strokeWidth={1}
        className="absolute -top-2 right-3 size-16 text-accent opacity-15 sm:size-24"
      />
      <blockquote
        cite={recommendation.linkedinUrl}
        className="flex flex-col gap-3 pr-10 font-display text-xl leading-relaxed sm:pr-16"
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
      <figcaption className="mt-auto flex items-start gap-4 border-t border-border pt-5 text-sm">
        <Monogram name={recommendation.author} className="mt-1 size-11" />
        <div>
          <ExternalLink
            href={recommendation.linkedinUrl}
            newTabHint={newTabHint}
            aria-label={interpolate(labels.authorProfileLabel, {
              name: recommendation.author,
            })}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-sm text-base font-semibold underline-offset-4 hover:text-accent hover:underline"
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
        </div>
      </figcaption>
    </Card>
  );
}

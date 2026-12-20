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
};

/**
 * LinkedIn recommendation rendered as a quotation: `<figure>` with a
 * `<blockquote>` and a `<figcaption>` crediting the author.
 *
 * The author's name links to their LinkedIn profile; its accessible name
 * ("LinkedIn profile of …") contains the visible name (WCAG 2.5.3). When the
 * text is a translation, a notice says so.
 *
 * Every card has the same height: the quotation sits in a fixed-height
 * scroll area (about eleven lines, enough for a typical recommendation)
 * with an always-visible scrollbar. The area is keyboard-focusable and
 * named ("Recommendation from …") so keyboard users can scroll it too.
 *
 * Styled after the résumé: a golden yellow bar on the left edge, a quote
 * mark in a tinted circle, the relationship as a tinted pill and a petrol
 * monogram avatar. A pointer-following glow (`data-spotlight`) is added on
 * hover.
 */
export function RecommendationCard({
  recommendation,
  locale,
  labels,
  newTabHint,
}: RecommendationCardProps) {
  const paragraphs = localize(recommendation.text, locale);
  const authorTitle = [
    localize(recommendation.authorTitle, locale),
    recommendation.company,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <Card
      as="figure"
      data-spotlight
      className="relative h-full gap-5 overflow-hidden pl-8 hover:border-control-border motion-safe:transition-colors sm:p-8 sm:pl-10"
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-8 left-0 w-1.5 rounded-r-full bg-highlight"
      />
      <span
        aria-hidden="true"
        className="inline-flex size-11 items-center justify-center rounded-full bg-tint text-tint-foreground"
      >
        <Icon name="quote" className="size-5" />
      </span>
      <div
        role="region"
        aria-label={interpolate(labels.textRegionLabel, {
          name: recommendation.author,
        })}
        // A scrollable region must be reachable with the keyboard (WCAG
        // 2.1.1): the named region is made focusable on purpose.
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        className="scroll-area h-[11lh] pr-3 text-base leading-relaxed sm:text-lg"
      >
        <blockquote
          cite={recommendation.linkedinUrl}
          className="flex flex-col gap-3 text-foreground"
        >
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </blockquote>
      </div>
      {isTranslated(recommendation, locale) && (
        <p className="text-sm text-muted italic">
          {labels.translatedFrom[recommendation.originalLanguage]}
        </p>
      )}
      <figcaption className="mt-auto flex items-start gap-4 border-t border-border pt-5 text-sm">
        <Monogram name={recommendation.author} className="mt-1 size-11" />
        <div className="flex min-w-0 flex-col gap-1">
          <ExternalLink
            href={recommendation.linkedinUrl}
            newTabHint={newTabHint}
            aria-label={interpolate(labels.authorProfileLabel, {
              name: recommendation.author,
            })}
            className="inline-flex min-h-11 items-center gap-1.5 self-start rounded-sm text-base font-bold text-accent underline-offset-4 hover:underline"
          >
            {recommendation.author}
          </ExternalLink>
          <p className="-mt-2 text-muted">{authorTitle}</p>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="rounded-full bg-tint px-3 py-0.5 text-xs font-bold text-tint-foreground">
              {localize(recommendation.relation, locale)}
            </span>
            <time
              dateTime={recommendation.date}
              className="font-mono text-xs text-muted"
            >
              {formatFullDate(recommendation.date, locale)}
            </time>
          </p>
        </div>
      </figcaption>
    </Card>
  );
}

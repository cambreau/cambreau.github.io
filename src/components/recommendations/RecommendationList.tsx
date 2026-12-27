import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Recommendation } from "@/types/recommendation";
import { RecommendationCard } from "./RecommendationCard";

/** Props of {@link RecommendationList}. */
export type RecommendationListProps = {
  /** Recommendations to display, in order. */
  recommendations: Recommendation[];
  /** Display locale. */
  locale: Locale;
  /** Translated recommendation copy (`dictionary.recommendations`). */
  labels: Dictionary["recommendations"];
  /** Translated new tab hint (`dictionary.common.externalLinkHint`). */
  newTabHint: string;
};

/**
 * Responsive grid of recommendation cards, rendered as a list. Cards share
 * the same height (long texts scroll inside their card). Each card rises
 * into view on scroll when the visitor allows motion.
 *
 * @param props See {@link RecommendationListProps}.
 * @returns A `<ul>` with one {@link RecommendationCard} per recommendation.
 */
export function RecommendationList({
  recommendations,
  ...cardProps
}: RecommendationListProps) {
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {recommendations.map((recommendation) => (
        <li key={recommendation.id} className="reveal">
          <RecommendationCard recommendation={recommendation} {...cardProps} />
        </li>
      ))}
    </ul>
  );
}

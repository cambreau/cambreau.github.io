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
 * Recommendation cards in a masonry layout (CSS columns), rendered as a
 * list: texts of very different lengths pack without large gaps. Columns
 * fill top to bottom, so the DOM and reading order stay chronological. Each
 * card rises into view on scroll when the visitor allows motion.
 */
export function RecommendationList({
  recommendations,
  ...cardProps
}: RecommendationListProps) {
  return (
    <ul className="gap-6 md:columns-2">
      {recommendations.map((recommendation) => (
        <li key={recommendation.id} className="reveal mb-6 break-inside-avoid">
          <RecommendationCard recommendation={recommendation} {...cardProps} />
        </li>
      ))}
    </ul>
  );
}

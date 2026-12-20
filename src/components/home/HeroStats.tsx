import { cn } from "@/lib/cn";
import { staggerStyle } from "@/lib/motion";

/** One figure shown by {@link HeroStats}. */
export type HeroStat = {
  /** Stable key, used as the React key. */
  id: string;
  /** Number shown in large type. */
  value: number;
  /** Translated label, already inflected for `value`. */
  label: string;
};

/** Props of {@link HeroStats}. */
export type HeroStatsProps = {
  /** Figures to show, in display order. */
  stats: readonly HeroStat[];
  /** Stagger position of the first figure in the entrance animation. */
  startPosition?: number;
  /** Extra classes for the `<dl>` element. */
  className?: string;
};

/**
 * Key figures of the portfolio as a description list. Each `dt` (label)
 * comes before its `dd` (number) in the DOM for screen readers, while
 * `flex-col-reverse` shows the number above the label.
 */
export function HeroStats({
  stats,
  startPosition = 0,
  className,
}: HeroStatsProps) {
  return (
    <dl
      className={cn(
        "grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3",
        className,
      )}
    >
      {stats.map((stat, index) => (
        <div
          key={stat.id}
          className="flex flex-col-reverse gap-1 bg-surface/80 px-6 py-5 backdrop-blur stagger motion-safe:animate-rise"
          style={staggerStyle(startPosition + index)}
        >
          <dt className="font-mono text-xs tracking-wider text-muted uppercase">
            {stat.label}
          </dt>
          <dd className="font-display text-4xl font-medium text-foreground tabular-nums">
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

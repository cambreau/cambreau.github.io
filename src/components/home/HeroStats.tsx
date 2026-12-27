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
 *
 * @param props See {@link HeroStatsProps}.
 * @returns A `<dl>` with one entry per figure.
 */
export function HeroStats({
  stats,
  startPosition = 0,
  className,
}: HeroStatsProps) {
  return (
    <dl className={cn("grid grid-cols-1 gap-3 sm:grid-cols-3", className)}>
      {stats.map((stat, index) => (
        <div
          key={stat.id}
          className="flex flex-col-reverse gap-1 surface px-6 py-5 stagger motion-safe:animate-rise"
          style={staggerStyle(startPosition + index)}
        >
          <dt className="text-xs font-bold tracking-widest text-muted uppercase">
            {stat.label}
          </dt>
          <dd className="flex items-center gap-3 font-display text-4xl font-black text-accent tabular-nums">
            <span
              aria-hidden="true"
              className="size-2.5 rounded-sm bg-highlight"
            />
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

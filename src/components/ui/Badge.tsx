import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/**
 * Color of a badge. `professional`, `academic` and `personal` match the
 * project types; every tone meets the WCAG AA contrast ratio.
 */
export type BadgeTone = "neutral" | "professional" | "academic" | "personal";

/** Props of {@link Badge}. Accepts every `<span>` attribute. */
export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  /** Color (default `neutral`). */
  tone?: BadgeTone;
};

/** Classes of each tone. */
const toneClasses: Record<BadgeTone, string> = {
  neutral:
    "border border-border bg-background font-mono text-xs text-foreground",
  professional: "bg-professional-bg text-professional-fg",
  academic: "bg-academic-bg text-academic-fg",
  personal: "bg-personal-bg text-personal-fg",
};

/**
 * Small inline label (project type, technology…). The color is decorative:
 * the text alone must carry the meaning (WCAG 1.4.1).
 */
export function Badge({ tone = "neutral", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-medium",
        toneClasses[tone],
        className,
      )}
      {...props}
    />
  );
}

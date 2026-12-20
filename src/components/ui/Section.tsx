import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { staggerStyle } from "@/lib/motion";
import { Container } from "./Container";

/** Heading level available for a section title. */
export type SectionHeadingLevel = "h1" | "h2" | "h3";

/** Props of {@link Section}. */
export type SectionProps = {
  /** `id` of the title, referenced by `aria-labelledby`. Must be unique on the page. */
  headingId: string;
  /** Section title. */
  title: ReactNode;
  /** Heading level of the title (default `h2`). Keep the page outline logical. */
  headingLevel?: SectionHeadingLevel;
  /** Optional text shown under the title. */
  intro?: ReactNode;
  /** Optional element shown next to the title (e.g. a "See all" link). */
  action?: ReactNode;
  /** Section content. */
  children?: ReactNode;
  /** Extra classes for the `<section>` element. */
  className?: string;
};

/**
 * Page section labelled by its own title (`aria-labelledby`), so it appears
 * as a named region in screen reader landmark lists.
 *
 * The title follows the résumé's heading style: bold uppercase petrol text
 * with a golden yellow bar on its left and a thin rule underneath. The
 * heading block rises into view on scroll (`.reveal`, only when motion is
 * allowed).
 */
export function Section({
  headingId,
  title,
  headingLevel: Heading = "h2",
  intro,
  action,
  children,
  className,
}: SectionProps) {
  const isPageTitle = Heading === "h1";
  return (
    <section
      aria-labelledby={headingId}
      className={cn("py-16 sm:py-20", className)}
    >
      <Container>
        <div className="reveal mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
          <div className="max-w-2xl">
            <Heading
              id={headingId}
              className={cn(
                "flex items-stretch gap-4 font-display font-black tracking-wide text-accent uppercase",
                isPageTitle
                  ? "text-4xl motion-safe:animate-rise sm:text-5xl"
                  : "text-2xl sm:text-3xl",
              )}
            >
              <span
                aria-hidden="true"
                className="w-1.5 shrink-0 rounded-full bg-highlight"
              />
              <span>{title}</span>
            </Heading>
            {intro && (
              <p
                className={cn(
                  "mt-4 text-lg text-muted",
                  isPageTitle && "stagger motion-safe:animate-rise",
                )}
                style={isPageTitle ? staggerStyle(1) : undefined}
              >
                {intro}
              </p>
            )}
          </div>
          {action}
        </div>
        {children}
      </Container>
    </section>
  );
}

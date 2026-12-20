import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { staggerStyle } from "@/lib/motion";
import { formatIndex } from "@/lib/text";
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
  /**
   * Optional position of the section on the page, shown as a decorative
   * number (`01`) above the title. Hidden from assistive technologies.
   */
  index?: number;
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
 * The title uses the display serif; the heading block rises into view on
 * scroll (`.reveal`, only when motion is allowed).
 */
export function Section({
  headingId,
  title,
  headingLevel: Heading = "h2",
  index,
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
        <div className="reveal mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            {index !== undefined && (
              <p
                aria-hidden="true"
                className="mb-3 flex items-center gap-3 font-mono text-sm text-accent"
              >
                {formatIndex(index)}
                <span className="h-px w-12 bg-current" />
              </p>
            )}
            <Heading
              id={headingId}
              className={cn(
                "font-display font-medium tracking-tight text-foreground",
                isPageTitle
                  ? "text-5xl motion-safe:animate-rise sm:text-6xl"
                  : "text-3xl sm:text-4xl",
              )}
            >
              {title}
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

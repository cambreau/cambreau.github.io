import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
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
  return (
    <section aria-labelledby={headingId} className={cn("py-12", className)}>
      <Container>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <Heading
              id={headingId}
              className={cn(
                "font-bold tracking-tight text-foreground",
                Heading === "h1" ? "text-4xl" : "text-2xl",
              )}
            >
              {title}
            </Heading>
            {intro && <p className="mt-3 text-muted">{intro}</p>}
          </div>
          {action}
        </div>
        {children}
      </Container>
    </section>
  );
}

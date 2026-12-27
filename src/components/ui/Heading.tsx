import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/** Heading element, which sets the place of the title in the page outline. */
export type HeadingLevel = "h1" | "h2" | "h3";

/** Visual size of a heading, independent from its level. */
export type HeadingSize = "hero" | "page" | "section" | "card";

/** Props of {@link Heading}. Accepts every heading attribute. */
export type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  /** Element to render (default `h2`). Keep the page outline logical. */
  level?: HeadingLevel;
  /** Visual size (default `section`). */
  size?: HeadingSize;
  /** Accent-colored text with a golden yellow bar on its left (default `false`). */
  bar?: boolean;
};

/** Classes of each size, defined in `styles/elements.css`. */
const sizeClasses: Record<HeadingSize, string> = {
  hero: "heading-hero",
  page: "heading-page",
  section: "heading-section",
  card: "heading-card",
};

/**
 * Title in the résumé style. `level` carries the meaning (page outline) and
 * `size` the look, so one can change without the other. The color is
 * inherited unless `bar` is set.
 *
 * @param props See {@link HeadingProps}.
 * @returns The `level` element with the styles of `size`.
 */
export function Heading({
  level: Element = "h2",
  size = "section",
  bar = false,
  className,
  children,
  ...props
}: HeadingProps) {
  return (
    <Element
      className={cn(
        "heading",
        sizeClasses[size],
        bar && "accent-bar pl-3 text-accent",
        className,
      )}
      {...props}
    >
      {children}
    </Element>
  );
}

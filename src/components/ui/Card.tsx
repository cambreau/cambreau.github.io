import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/** HTML element rendered by a card. */
export type CardElement = "article" | "div" | "figure" | "li";

/** Props of {@link Card}. */
export type CardProps = HTMLAttributes<HTMLElement> & {
  /**
   * Element to render (default `article`). Use `li` inside a list,
   * `figure` for a quotation.
   */
  as?: CardElement;
};

/**
 * Bordered surface that groups the content of a single item.
 *
 * @param props See {@link CardProps}.
 * @returns The `as` element with the card styles.
 */
export function Card({
  as: Element = "article",
  className,
  ...props
}: CardProps) {
  return (
    <Element
      className={cn("flex flex-col surface p-6", className)}
      {...props}
    />
  );
}

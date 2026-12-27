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

/** Bordered surface that groups the content of a single item. */
export function Card({
  as: Element = "article",
  className,
  ...props
}: CardProps) {
  return (
    <Element
      className={cn(
        "flex flex-col rounded-card border border-border bg-surface p-6",
        className,
      )}
      {...props}
    />
  );
}

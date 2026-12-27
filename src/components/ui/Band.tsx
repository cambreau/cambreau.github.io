import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/** HTML element rendered by a band. */
export type BandElement = "div" | "header";

/** Props of {@link Band}. Accepts every HTML attribute. */
export type BandProps = HTMLAttributes<HTMLElement> & {
  /** Element to render (default `div`). */
  as?: BandElement;
  /** Add the pointer-following glow (default `false`). */
  spotlight?: boolean;
  /** Extra classes of the decorative dot grid, usually its fade mask. */
  gridClassName?: string;
};

/**
 * Petrol surface with a decorative dot grid, echoing the résumé header.
 * Decorations placed inside with a negative `z-index` stay between the
 * background and the content.
 *
 * @param props See {@link BandProps}.
 * @returns The `as` element with its decorative grid behind the children.
 */
export function Band({
  as: Element = "div",
  spotlight = false,
  gridClassName,
  className,
  children,
  ...props
}: BandProps) {
  return (
    <Element
      data-spotlight={spotlight || undefined}
      className={cn("relative isolate overflow-hidden band", className)}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 dot-grid text-band-foreground",
          gridClassName,
        )}
      />
      {children}
    </Element>
  );
}

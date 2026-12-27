import type { ReactNode } from "react";

/** Props of {@link VisuallyHidden}. */
export type VisuallyHiddenProps = {
  /** Text announced by screen readers but not displayed. */
  children: ReactNode;
};

/**
 * Hides content visually while keeping it available to assistive
 * technologies (Tailwind `sr-only`). Use it to add context that sighted
 * users get from the layout, e.g. "(opens in a new tab)".
 *
 * @param props See {@link VisuallyHiddenProps}.
 * @returns A `<span>` hidden visually but read by screen readers.
 */
export function VisuallyHidden({ children }: VisuallyHiddenProps) {
  return <span className="sr-only">{children}</span>;
}

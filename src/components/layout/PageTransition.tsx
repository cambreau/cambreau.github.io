import { ViewTransition, type ReactNode } from "react";

/** Props of {@link PageTransition}. */
export type PageTransitionProps = {
  /** Page content. */
  children: ReactNode;
};

/**
 * Animates page changes with the browser View Transitions API: the old page
 * fades out, the new one rises in (classes `page-exit` / `page-enter` in
 * `styles/motion.css`).
 *
 * Must wrap the content of each `page.tsx`, not the layout: layouts persist
 * across navigations, so enter and exit would never fire there. Browsers
 * without support, and visitors who reduce motion, get an instant swap.
 *
 * @param props See {@link PageTransitionProps}.
 * @returns The page content inside a `ViewTransition`.
 */
export function PageTransition({ children }: PageTransitionProps) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}

/** Props of {@link SkipLink}. */
export type SkipLinkProps = {
  /** `id` of the main content element (without `#`). */
  targetId: string;
  /** Translated link text (`dictionary.skipLink`). */
  label: string;
};

/**
 * "Skip to main content" link (WCAG 2.4.1). Hidden until it receives
 * keyboard focus; it must be the first focusable element of the page.
 *
 * @param props See {@link SkipLinkProps}.
 * @returns An `<a>` that is only visible when focused.
 */
export function SkipLink({ targetId, label }: SkipLinkProps) {
  return (
    <a
      href={`#${targetId}`}
      className="sr-only rounded-md bg-accent px-4 py-3 font-bold text-accent-foreground focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
    >
      {label}
    </a>
  );
}

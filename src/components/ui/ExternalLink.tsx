import type { AnchorHTMLAttributes, ReactNode } from "react";
import { Icon } from "./Icon";
import { VisuallyHidden } from "./VisuallyHidden";

/** Props of {@link ExternalLink}. */
export type ExternalLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "target" | "rel"
> & {
  /** External URL. */
  href: string;
  /** Link content. */
  children: ReactNode;
  /**
   * Translated hint announcing that the link opens a new tab, e.g.
   * "(opens in a new tab)" (`dictionary.common.externalLinkHint`).
   */
  newTabHint: string;
  /** Show the external link icon after the content (default `true`). */
  showIcon?: boolean;
};

/**
 * Link to another site, opened in a new tab.
 *
 * - Adds `rel="noopener noreferrer"` for security and privacy.
 * - Warns screen reader users that a new tab opens: the hint is appended to
 *   the `aria-label` when one is given, otherwise rendered as visually
 *   hidden text (WCAG 3.2.5).
 *
 * @param props See {@link ExternalLinkProps}.
 * @returns An `<a>` that opens in a new tab and says so to screen readers.
 */
export function ExternalLink({
  href,
  children,
  newTabHint,
  showIcon = true,
  "aria-label": ariaLabel,
  ...props
}: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ? `${ariaLabel} ${newTabHint}` : undefined}
      {...props}
    >
      {children}
      {showIcon && <Icon name="externalLink" className="size-3.5" />}
      {!ariaLabel && <VisuallyHidden> {newTabHint}</VisuallyHidden>}
    </a>
  );
}

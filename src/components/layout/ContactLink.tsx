import type { ReactNode } from "react";
import {
  buttonStyles,
  type ButtonVariant,
} from "@/components/ui/button-styles";
import { ExternalButtonLink } from "@/components/ui/ExternalButtonLink";
import { profile } from "@/content/profile";

/** Props of {@link ContactLink}. */
export type ContactLinkProps = {
  /** Link content (translated label, optionally with an icon). */
  children: ReactNode;
  /** Translated "(opens in a new tab)" hint, used for the LinkedIn fallback. */
  newTabHint: string;
  /** Button variant (default `primary`). */
  variant?: ButtonVariant;
  /** Extra classes, merged with the button styles. */
  className?: string;
};

/**
 * Button-styled link to contact the portfolio owner: a `mailto:` link when
 * `profile.email` is set, otherwise the LinkedIn profile in a new tab.
 *
 * @param props See {@link ContactLinkProps}.
 * @returns A `mailto:` link when the profile has an email, otherwise a link to
 *   the LinkedIn profile.
 */
export function ContactLink({
  children,
  newTabHint,
  variant = "primary",
  className,
}: ContactLinkProps) {
  if (profile.email) {
    return (
      <a
        href={`mailto:${profile.email}`}
        className={buttonStyles({ variant, className })}
      >
        {children}
      </a>
    );
  }
  return (
    <ExternalButtonLink
      href={profile.linkedinUrl}
      newTabHint={newTabHint}
      variant={variant}
      className={className}
    >
      {children}
    </ExternalButtonLink>
  );
}

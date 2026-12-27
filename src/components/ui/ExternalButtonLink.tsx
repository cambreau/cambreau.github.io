import {
  buttonStyles,
  type ButtonSize,
  type ButtonVariant,
} from "./button-styles";
import { ExternalLink, type ExternalLinkProps } from "./ExternalLink";

/** Props of {@link ExternalButtonLink}. */
export type ExternalButtonLinkProps = ExternalLinkProps & {
  /** Visual variant (default `primary`). */
  variant?: ButtonVariant;
  /** Size (default `md`). */
  size?: ButtonSize;
};

/**
 * {@link ExternalLink} styled as a button: opens a new tab and announces it.
 * For internal navigation, use `ButtonLink`.
 *
 * @param props See {@link ExternalButtonLinkProps}.
 * @returns An {@link ExternalLink} styled as a button.
 */
export function ExternalButtonLink({
  variant,
  size,
  className,
  ...props
}: ExternalButtonLinkProps) {
  return (
    <ExternalLink
      className={buttonStyles({ variant, size, className })}
      {...props}
    />
  );
}

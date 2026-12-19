import Link from "next/link";
import type { ComponentProps } from "react";
import {
  buttonStyles,
  type ButtonSize,
  type ButtonVariant,
} from "./button-styles";

/** Props of {@link ButtonLink}. */
export type ButtonLinkProps = ComponentProps<typeof Link> & {
  /** Visual variant (default `primary`). */
  variant?: ButtonVariant;
  /** Size (default `md`). */
  size?: ButtonSize;
};

/**
 * Internal navigation link styled as a button. It stays a real `<a>`: use
 * it when the action navigates, and {@link Button} when it does not.
 */
export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={buttonStyles({ variant, size, className })} {...props} />
  );
}

import type { ButtonHTMLAttributes } from "react";
import {
  buttonStyles,
  type ButtonSize,
  type ButtonVariant,
} from "./button-styles";

/** Props of {@link Button}. */
export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Visual variant (default `primary`). */
  variant?: ButtonVariant;
  /** Size (default `md`). */
  size?: ButtonSize;
};

/**
 * Native `<button>` with the design system styles. Defaults to
 * `type="button"` so it never submits a form by accident.
 *
 * For a toggle (e.g. a filter), pass `aria-pressed`.
 *
 * @param props See {@link ButtonProps}.
 * @returns A styled `<button>`.
 */
export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonStyles({ variant, size, className })}
      {...props}
    />
  );
}

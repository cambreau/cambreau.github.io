/**
 * @file Shared button styles, used by {@link Button} and {@link ButtonLink} so
 * that buttons and links that look like buttons stay identical.
 */

import { cn } from "@/lib/cn";

/** Visual variant of a button. */
export type ButtonVariant = "primary" | "secondary" | "ghost";

/** Size of a button. Every size keeps a touch target of at least 44 px. */
export type ButtonSize = "md" | "sm";

/** Options of {@link buttonStyles}. */
export type ButtonStyleOptions = {
  /** Visual variant (default `primary`). */
  variant?: ButtonVariant;
  /** Size (default `md`). */
  size?: ButtonSize;
  /** Extra classes, merged last so they can override the defaults. */
  className?: string;
};

/**
 * Classes shared by every variant. Icons inside a button slide slightly on
 * hover (only when motion is allowed).
 */
const baseClasses =
  "group/button inline-flex items-center justify-center gap-2 rounded-full font-medium disabled:cursor-not-allowed disabled:opacity-60 motion-safe:transition-[color,background-color,border-color,box-shadow,transform] motion-safe:duration-300 [&_svg]:motion-safe:transition-transform [&_svg]:motion-safe:duration-300 hover:[&_svg]:motion-safe:translate-x-0.5";

/** Classes of each variant. */
const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-accent-foreground shadow-[0_8px_24px_-12px_var(--color-accent)] hover:bg-accent-hover hover:shadow-[0_12px_32px_-12px_var(--color-accent-glow)]",
  secondary:
    "border border-control-border bg-surface/60 text-foreground backdrop-blur hover:border-foreground hover:bg-surface",
  ghost:
    "text-foreground underline decoration-transparent decoration-2 underline-offset-8 hover:decoration-accent motion-safe:transition-[text-decoration-color]",
};

/** Classes of each size. */
const sizeClasses: Record<ButtonSize, string> = {
  md: "min-h-11 px-5 text-base",
  sm: "min-h-11 px-3 text-sm",
};

/**
 * Builds the class string of a button.
 *
 * @param options Variant, size and extra classes.
 * @returns The merged class string.
 *
 * @example
 * <a className={buttonStyles({ variant: "secondary" })} href="…">…</a>
 */
export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: ButtonStyleOptions = {}): string {
  return cn(baseClasses, variantClasses[variant], sizeClasses[size], className);
}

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

/** Classes shared by every variant. */
const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-md font-medium motion-safe:transition-colors disabled:cursor-not-allowed disabled:opacity-60";

/** Classes of each variant. */
const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-accent text-accent-foreground hover:bg-accent-hover",
  secondary:
    "border border-control-border bg-background text-foreground hover:bg-surface",
  ghost: "text-foreground underline-offset-4 hover:underline",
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

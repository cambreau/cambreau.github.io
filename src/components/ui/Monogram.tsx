import { cn } from "@/lib/cn";
import { getInitials } from "@/lib/text";

/** Props of {@link Monogram}. */
export type MonogramProps = {
  /** Full name the initials are taken from. */
  name: string;
  /** Extra classes (size, colors…), merged with `cn()`. */
  className?: string;
};

/**
 * Circular badge showing a person's initials, used as an avatar.
 *
 * Decorative (`aria-hidden`): the full name must always be written next to
 * it, so assistive technologies do not read the initials twice.
 *
 * @param props See {@link MonogramProps}.
 * @returns A decorative `<span>` with the initials, hidden from assistive
 *   technologies.
 */
export function Monogram({ name, className }: MonogramProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-band font-display text-base font-black text-band-foreground ring-2 ring-highlight ring-offset-2 ring-offset-surface",
        className,
      )}
    >
      {getInitials(name)}
    </span>
  );
}

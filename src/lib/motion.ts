/**
 * @file Helpers for the entrance animations defined in `styles/motion.css`.
 */

import type { CSSProperties } from "react";
import type { ClassValue } from "clsx";
import { cn } from "@/lib/cn";

/** Props returned by {@link riseIn}, to spread on an element. */
export type RiseInProps = {
  /** Animation classes merged with the element's own classes. */
  className: string;
  /** Sets the `--stagger` custom property read by the `stagger` utility. */
  style: CSSProperties;
};

/**
 * Props that make an element rise into place on load, delayed by its position
 * in a staggered sequence. Keeps the animation classes and the `--stagger`
 * style together: one is useless without the other.
 *
 * The animation only runs when the visitor allows motion (`motion-safe:`).
 *
 * @param position 0-based position in the sequence.
 * @param classes The element's own classes. Pass them here: a `className`
 *   next to the spread would replace the animation classes.
 * @returns The `className` and `style` props.
 *
 * @example
 * <p {...riseIn(2, "mt-3 text-2xl")}>…</p>
 */
export function riseIn(
  position: number,
  ...classes: ClassValue[]
): RiseInProps {
  return {
    className: cn("stagger motion-safe:animate-rise", classes),
    style: { "--stagger": position } as CSSProperties,
  };
}

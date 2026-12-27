/**
 * @file Helpers for the entrance animations defined in `styles/motion.css`.
 */

import type { CSSProperties } from "react";

/**
 * Inline style that sets an element's position in a staggered entrance
 * sequence, read by the `stagger` utility (`animation-delay`).
 *
 * @param position - 0-based position in the sequence.
 * @returns A style object setting the `--stagger` custom property.
 *
 * @example
 * <p className="stagger motion-safe:animate-rise" style={staggerStyle(2)} />
 */
export function staggerStyle(position: number): CSSProperties {
  return { "--stagger": position } as CSSProperties;
}

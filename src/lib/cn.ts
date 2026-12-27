/**
 * @file Tailwind class name composition.
 */

import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * `twMerge` aware of the custom radius and duration tokens of
 * `src/app/styles/theme.css`. Without this, `rounded-card` and `rounded-xl`
 * would both be kept.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: { radius: ["card", "band"] },
    classGroups: { duration: [{ duration: ["control", "card"] }] },
  },
});

/**
 * Joins class names and resolves Tailwind conflicts: the **last** class of a
 * group wins (`cn("px-2", "px-4")` → `"px-4"`).
 *
 * This is how components let callers override their default styles through
 * `className` — **never** with the CSS important flag or Tailwind's `!` modifier,
 * which are forbidden in this project.
 *
 * @param inputs Class names, conditional objects or arrays (see `clsx`).
 * @returns The merged class string.
 *
 * @example
 * cn("rounded px-2", isActive && "bg-accent", className);
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

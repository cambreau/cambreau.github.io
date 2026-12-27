/**
 * @file Small text helpers used for decorative labels.
 */

/**
 * Formats a position in a list as a zero-padded index (`1` → `"01"`), used
 * for decorative numbering of sections and cards.
 *
 * @param position - 1-based position.
 * @param digits - Minimum number of digits (default 2).
 * @returns The padded index.
 */
export function formatIndex(position: number, digits = 2): string {
  return String(position).padStart(digits, "0");
}

/**
 * Builds the initials of a person's name, used for monogram avatars.
 *
 * Takes the first letter of the first and last words (`"Marie-Ève Tremblay"`
 * → `"MT"`), uppercased the same way whatever the locale
 * of the machine.
 *
 * @param name - Full name.
 * @returns One or two uppercase letters, or an empty string for an empty name.
 */
export function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = words[0];
  if (!first) return "";
  const last = words.length > 1 ? words[words.length - 1] : undefined;
  return [first, last]
    .filter((word): word is string => Boolean(word))
    .map((word) => Array.from(word)[0] ?? "")
    .join("")
    .toUpperCase();
}

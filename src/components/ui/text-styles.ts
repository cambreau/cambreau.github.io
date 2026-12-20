/**
 * @file Shared typographic class names, for elements whose tag varies
 * (`label`, `legend`, `dt`…) and therefore cannot be a single component.
 */

/**
 * Small uppercase label in the résumé style (bold, wide tracking, accent
 * color). Used for form labels, legends and description terms.
 */
export const eyebrowStyles =
  "text-xs font-bold tracking-widest text-accent uppercase";

/**
 * Small pill for secondary facts (dates, counts), echoing the date chips of
 * the résumé.
 */
export const pillStyles =
  "inline-flex items-center rounded-full bg-tint px-2.5 py-0.5 font-mono text-xs text-tint-foreground";

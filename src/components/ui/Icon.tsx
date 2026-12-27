import type { SVGProps } from "react";
import { cn } from "@/lib/cn";

/**
 * SVG paths of the available icons (24×24 grid, stroked), adapted from
 * Lucide (ISC license).
 */
const iconPaths = {
  arrowLeft: ["m12 19-7-7 7-7", "M19 12H5"],
  arrowRight: ["M5 12h14", "m12 5 7 7-7 7"],
  arrowUp: ["m5 12 7-7 7 7", "M12 19V5"],
  arrowUpRight: ["M7 7h10v10", "M7 17 17 7"],
  chevronDown: ["m6 9 6 6 6-6"],
  externalLink: [
    "M15 3h6v6",
    "M10 14 21 3",
    "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
  ],
  play: [
    "M6 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L7.5 3.64A1 1 0 0 0 6 4.5z",
  ],
  x: ["M18 6 6 18", "m6 6 12 12"],
  fileText: [
    "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z",
    "M14 2v4a2 2 0 0 0 2 2h4",
    "M10 9H8",
    "M16 13H8",
    "M16 17H8",
  ],
  quote: [
    "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
    "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
  ],
} as const;

/** Name of an available icon. */
export type IconName = keyof typeof iconPaths;

/** Props of {@link Icon}. */
export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Icon to draw. */
  name: IconName;
};

/**
 * Decorative icon. Always hidden from assistive technologies
 * (`aria-hidden`): the meaning must be carried by the surrounding text or by
 * the `aria-label` of the parent control.
 *
 * @param props See {@link IconProps}.
 * @returns A decorative inline `<svg>`, hidden from assistive technologies.
 */
export function Icon({ name, className, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn("size-4 shrink-0", className)}
      {...props}
    >
      {iconPaths[name].map((path) => (
        <path key={path} d={path} />
      ))}
    </svg>
  );
}

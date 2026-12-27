import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/** Props of {@link Container}. Accepts every `<div>` attribute. */
export type ContainerProps = HTMLAttributes<HTMLDivElement>;

/**
 * Centers content horizontally with a maximum width and responsive side
 * padding. Used by the header, footer and page sections so they align.
 *
 * @param props See {@link ContainerProps}.
 * @returns A centered `<div>` with a maximum width.
 */
export function Container({ className, ...props }: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full max-w-5xl px-4 sm:px-6", className)}
      {...props}
    />
  );
}

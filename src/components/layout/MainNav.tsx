"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { isActivePath } from "@/lib/routes";

/** A link of the main navigation. */
export type NavItem = {
  /** Destination path. */
  href: string;
  /** Translated link text. */
  label: string;
  /** Only mark the link as current on the exact path (e.g. the home page). */
  exact?: boolean;
};

/** Props of {@link MainNav}. */
export type MainNavProps = {
  /** Links to display, in order. */
  items: NavItem[];
  /** Translated accessible name of the `<nav>` (`dictionary.nav.label`). */
  label: string;
  /** Extra classes for the `<nav>` element. */
  className?: string;
};

/**
 * Main site navigation. Client Component because it reads the current path
 * to expose the active link with `aria-current="page"` (and style it).
 *
 * **Accepted impurity:** the path comes from the router (`usePathname`), not
 * from props. Receiving it as a prop would only move the hook to the parent
 * and turn the whole header into a Client Component. The comparison is pure
 * ({@link isActivePath}).
 *
 * @param props See {@link MainNavProps}.
 * @returns A `<nav>` with one link per item.
 */
export function MainNav({ items, label, className }: MainNavProps) {
  const pathname = usePathname();

  return (
    <nav aria-label={label} className={className}>
      <ul className="flex flex-wrap items-center gap-x-1 gap-y-2">
        {items.map(({ href, label: itemLabel, exact }) => {
          const isCurrent = isActivePath(pathname, href, exact);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={isCurrent ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-full px-4 text-sm font-bold text-muted hover:bg-tint hover:text-tint-foreground motion-safe:transition-colors",
                  isCurrent &&
                    "bg-accent text-accent-foreground hover:bg-accent-hover hover:text-accent-foreground",
                )}
              >
                {itemLabel}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

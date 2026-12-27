"use client";

import { useEffect } from "react";

/** Attribute that opts an element into the spotlight effect. */
const SPOTLIGHT_SELECTOR = "[data-spotlight]";

/**
 * Feeds the pointer position to the spotlight effect defined in
 * `styles/elements.css`: on each pointer move, sets `--spotlight-x` and
 * `--spotlight-y` on the hovered `[data-spotlight]` element.
 *
 * A single document listener serves every card, so the cards themselves stay
 * Server Components. Updates are throttled to one per animation frame. The
 * glow only follows the user's own movement, so it is not auto-playing
 * motion. Renders nothing.
 */
export function PointerSpotlight() {
  useEffect(() => {
    let frame = 0;

    const handlePointerMove = (event: PointerEvent) => {
      if (frame || !(event.target instanceof Element)) return;
      const element = event.target.closest<HTMLElement>(SPOTLIGHT_SELECTOR);
      if (!element) return;
      const { clientX, clientY } = event;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const rect = element.getBoundingClientRect();
        element.style.setProperty("--spotlight-x", `${clientX - rect.left}px`);
        element.style.setProperty("--spotlight-y", `${clientY - rect.top}px`);
      });
    };

    document.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}

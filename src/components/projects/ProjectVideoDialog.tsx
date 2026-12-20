"use client";

import { useId, useRef } from "react";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";
import type { ProjectVideo } from "@/types/project";
import { Icon } from "@/components/ui/Icon";
import { ProjectVideoPlayer } from "./ProjectVideoPlayer";

/** Translated copy used by {@link ProjectVideoDialog}. */
export type ProjectVideoDialogLabels = {
  /** Short visible text of the trigger button (e.g. "Demo"). */
  trigger: string;
  /** Accessible name of the trigger; must contain the visible text (WCAG 2.5.3). */
  triggerLabel: string;
  /** Accessible name of the close button. */
  close: string;
  /** Fallback text shown when the browser cannot play the video. */
  fallback: string;
  /** Text of the download link inside the fallback. */
  download: string;
};

/** Props of {@link ProjectVideoDialog}. */
export type ProjectVideoDialogProps = {
  /** Video to play. */
  video: ProjectVideo;
  /** Project title, used as the window heading. */
  title: string;
  /** Display locale. */
  locale: Locale;
  /** Translated copy. */
  labels: ProjectVideoDialogLabels;
  /** Extra classes for the trigger button. */
  className?: string;
};

/**
 * "Demo" button that plays a project video in a modal window, without
 * leaving the current page.
 *
 * Built on the native `<dialog>` opened with `showModal()`: the browser
 * traps focus inside, makes the rest of the page inert, closes it with
 * Escape and returns focus to the trigger. `closedby="any"` also closes it
 * on a backdrop click where supported. The video is paused on close so it
 * never keeps playing out of sight.
 *
 * The trigger sits above the card's stretched title link (`relative z-10`)
 * so both stay clickable.
 */
export function ProjectVideoDialog({
  video,
  title,
  locale,
  labels,
  className,
}: ProjectVideoDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  /** Pauses the video when the window closes, whatever closed it. */
  function handleClose() {
    dialogRef.current?.querySelector("video")?.pause();
  }

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={labels.triggerLabel}
        onClick={() => dialogRef.current?.showModal()}
        className={cn(
          "relative z-10 inline-flex min-h-9 items-center gap-1.5 rounded-full bg-band-highlight px-3 text-xs font-bold tracking-wider text-band-ink uppercase hover:bg-highlight motion-safe:transition-colors",
          className,
        )}
      >
        <Icon name="play" className="size-3.5 fill-current" />
        {labels.trigger}
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        closedby="any"
        onClose={handleClose}
        className="m-auto w-[min(60rem,calc(100%-2rem))] max-w-none rounded-3xl bg-surface p-4 text-foreground shadow-2xl backdrop:bg-band-ink/75 open:motion-safe:animate-rise sm:p-6"
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2
            id={titleId}
            className="border-l-4 border-highlight pl-3 font-display text-lg font-black tracking-wide text-accent uppercase sm:text-xl"
          >
            {title}
          </h2>
          <button
            type="button"
            aria-label={labels.close}
            onClick={() => dialogRef.current?.close()}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-tint text-tint-foreground hover:bg-accent hover:text-accent-foreground motion-safe:transition-colors"
          >
            <Icon name="x" />
          </button>
        </div>
        <ProjectVideoPlayer
          video={video}
          locale={locale}
          fallbackText={labels.fallback}
          downloadLabel={labels.download}
        />
      </dialog>
    </>
  );
}

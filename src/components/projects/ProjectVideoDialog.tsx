"use client";

import { useId, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";
import type { ProjectVideo } from "@/types/project";
import { Heading } from "@/components/ui/Heading";
import { Icon } from "@/components/ui/Icon";
import { ProjectVideoPlayer } from "./ProjectVideoPlayer";

/** Translated copy used by {@link ProjectVideoDialog}. */
export type ProjectVideoDialogLabels = {
  /** Short visible text in the preview window's title bar (e.g. "Demo"). */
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
  /** Extra classes for the preview window (the trigger button). */
  className?: string;
};

/**
 * Mini browser window previewing a project video; clicking it plays the
 * full video in a modal window, without leaving the current page.
 *
 * The preview shows the poster (or the first frame) and, when motion is
 * allowed, plays the video muted while the pointer or keyboard focus is on
 * it, stopping as soon as it leaves. The play icon hides only while the
 * preview is playing. Nothing is downloaded before that
 * (`preload="none"` when a poster exists). The preview video is decorative:
 * the button carries the accessible name.
 *
 * Built on the native `<dialog>` opened with `showModal()`: the browser
 * traps focus inside, makes the rest of the page inert, closes it with
 * Escape and returns focus to the trigger. `closedby="any"` also closes it
 * on a backdrop click where supported. The video is paused on close so it
 * never keeps playing out of sight.
 *
 * The trigger sits above the card's stretched title link (`relative z-10`)
 * so both stay clickable.
 *
 * **Accepted impurity:** opening a `<dialog>` as a modal and playing or
 * pausing a video are imperative browser APIs with no declarative equivalent,
 * hence the refs. They are only used in event handlers, never during render.
 *
 * @param props See {@link ProjectVideoDialogProps}.
 * @returns The preview button and its (initially closed) `<dialog>`.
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

  const previewRef = useRef<HTMLVideoElement>(null);
  /** True from opening until the `close` event, which follows focus return. */
  const isDialogOpenRef = useRef(false);

  /** Whether the preview is playing: the play icon only hides meanwhile. */
  const [isPreviewPlaying, setIsPreviewPlaying] = useState(false);

  /** Opens the modal window (DOM side effect). */
  function openDialog(): void {
    isDialogOpenRef.current = true;
    dialogRef.current?.showModal();
  }

  /** Pauses the video when the window closes, whatever closed it (DOM side effect). */
  function handleClose(): void {
    isDialogOpenRef.current = false;
    dialogRef.current?.querySelector("video")?.pause();
  }

  /**
   * Plays the muted preview, unless the visitor prefers reduced motion (DOM
   * side effect). The preference is read on each call, so a change applies
   * without reloading the page.
   */
  function startPreview(): void {
    const preview = previewRef.current;
    if (!preview) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // play() rejects when interrupted by a quick pointer exit: harmless.
    preview.play().catch(() => {});
  }

  /** Starts the preview on focus, except when closing the window returns it. */
  function handleFocus(): void {
    if (!isDialogOpenRef.current) startPreview();
  }

  /** Stops the preview and rewinds it to the start (DOM side effect). */
  function stopPreview(): void {
    const preview = previewRef.current;
    if (!preview) return;
    preview.pause();
    preview.currentTime = 0;
  }

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={labels.triggerLabel}
        onClick={openDialog}
        onPointerEnter={startPreview}
        onPointerLeave={stopPreview}
        onFocus={handleFocus}
        onBlur={stopPreview}
        className={cn(
          "relative z-10 block w-full overflow-hidden rounded-xl border border-border bg-band text-left shadow-sm hover:border-control-border hover:shadow-md motion-safe:transition-[border-color,box-shadow] motion-safe:duration-control",
          className,
        )}
      >
        <span
          aria-hidden="true"
          className="flex items-center gap-1.5 px-3 py-2 text-band-foreground"
        >
          <span className="size-2 rounded-full bg-band-highlight" />
          <span className="size-2 rounded-full bg-band-foreground/50" />
          <span className="size-2 rounded-full bg-band-foreground/30" />
          <span className="ml-auto inline-flex items-center gap-1 text-[0.65rem] font-bold tracking-widest uppercase">
            <Icon name="play" className="size-2.5 fill-current" />
            {labels.trigger}
          </span>
        </span>
        <span aria-hidden="true" className="relative block">
          <video
            ref={previewRef}
            src={video.src}
            poster={video.poster}
            muted
            loop
            playsInline
            preload={video.poster ? "none" : "metadata"}
            tabIndex={-1}
            onPlaying={() => setIsPreviewPlaying(true)}
            onPause={() => setIsPreviewPlaying(false)}
            className="aspect-[16/10] w-full bg-tint object-cover object-top"
          />
          <span
            className={cn(
              "absolute inset-0 flex items-center justify-center bg-band-ink/20 motion-safe:transition-colors motion-safe:duration-control",
              isPreviewPlaying && "bg-transparent",
            )}
          >
            <span
              className={cn(
                "inline-flex size-12 items-center justify-center rounded-full bg-band-highlight text-band-ink shadow-lg motion-safe:transition-[transform,opacity] motion-safe:duration-control",
                isPreviewPlaying && "scale-0 opacity-0",
              )}
            >
              <Icon
                name="play"
                className="size-5 translate-x-0.5 fill-current"
              />
            </span>
          </span>
        </span>
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        closedby="any"
        onClose={handleClose}
        className="m-auto w-[min(60rem,calc(100%-2rem))] max-w-none rounded-band bg-surface p-4 text-foreground shadow-2xl backdrop:bg-band-ink/75 open:motion-safe:animate-rise sm:p-6"
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <Heading id={titleId} size="card" bar>
            {title}
          </Heading>
          <button
            type="button"
            aria-label={labels.close}
            onClick={() => dialogRef.current?.close()}
            className="icon-circle size-11 shrink-0 hover:bg-accent hover:text-accent-foreground motion-safe:transition-colors"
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

import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";
import { localize } from "@/lib/i18n";
import type { ProjectVideo } from "@/types/project";

/** Props of {@link ProjectVideoPlayer}. */
export type ProjectVideoPlayerProps = {
  /** Video to play. */
  video: ProjectVideo;
  /** Display locale: picks the title and the default captions track. */
  locale: Locale;
  /** Translated fallback text, shown when the browser cannot play the video. */
  fallbackText: string;
  /** Translated text of the download link inside the fallback. */
  downloadLabel: string;
  /** Extra classes for the `<video>` element. */
  className?: string;
};

/**
 * Native video player for a project demo.
 *
 * - Never autoplays and only loads metadata until the visitor presses play.
 * - Native controls stay keyboard and screen reader accessible.
 * - Every available captions track is listed; the one matching the page
 *   locale is on by default.
 * - A video without captions is treated as a silent demo and muted, so a
 *   narrated video must provide captions (WCAG 1.2.2).
 *
 * @param props See {@link ProjectVideoPlayerProps}.
 * @returns A `<video>` with its caption tracks and a download fallback.
 */
export function ProjectVideoPlayer({
  video,
  locale,
  fallbackText,
  downloadLabel,
  className,
}: ProjectVideoPlayerProps) {
  const tracks = Object.entries(video.captions ?? {}).flatMap(
    ([trackLocale, src]) => (src ? [{ trackLocale, src }] : []),
  );

  return (
    // The rule cannot see `<track>` elements rendered from data: captions
    // are listed below, and a video without them is muted.
    // eslint-disable-next-line jsx-a11y/media-has-caption
    <video
      controls
      playsInline
      preload="metadata"
      muted={tracks.length === 0}
      poster={video.poster}
      width={video.width}
      height={video.height}
      aria-label={localize(video.title, locale)}
      className={cn("h-auto w-full surface", className)}
    >
      <source src={video.src} type={video.type ?? "video/mp4"} />
      {tracks.map(({ trackLocale, src }) => (
        <track
          key={trackLocale}
          kind="captions"
          src={src}
          srcLang={trackLocale}
          label={trackLocale.toUpperCase()}
          default={trackLocale === locale}
        />
      ))}
      <p>
        {fallbackText} <a href={video.src}>{downloadLabel}</a>
      </p>
    </video>
  );
}

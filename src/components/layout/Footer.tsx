import type { Dictionary } from "@/i18n/dictionaries";
import { interpolate } from "@/lib/i18n";
import type { SocialLink } from "@/types/profile";
import { Container } from "@/components/ui/Container";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon } from "@/components/ui/Icon";

/** Props of {@link Footer}. */
export type FooterProps = {
  /** Dictionary of the current locale. */
  dictionary: Dictionary;
  /** Site owner's name, used in the sign-off and the copyright notice. */
  siteName: string;
  /** External profiles to list. */
  socialLinks: SocialLink[];
  /** `id` of the element the "back to top" link moves to (without `#`). */
  topTargetId: string;
  /** Copyright year (default: current year at build time). */
  year?: number;
};

/**
 * Site footer (`<footer>` landmark): large sign-off with the owner's name,
 * links to external profiles (a `<nav>` with its own translated name), a
 * "back to top" link and the copyright notice.
 */
export function Footer({
  dictionary,
  siteName,
  socialLinks,
  topTargetId,
  year = new Date().getFullYear(),
}: FooterProps) {
  const { footer, common } = dictionary;

  return (
    <footer className="mt-24 border-t border-border bg-surface/50">
      <Container className="py-12">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <p
            aria-hidden="true"
            className="font-display text-4xl font-black tracking-wide uppercase sm:text-5xl"
          >
            {siteName}
            <span className="text-highlight">.</span>
          </p>
          <nav aria-label={footer.socialLabel}>
            <ul className="flex flex-wrap gap-2">
              {socialLinks.map(({ label, url }) => (
                <li key={url}>
                  <ExternalLink
                    href={url}
                    newTabHint={common.externalLinkHint}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-control-border px-4 text-sm font-bold hover:border-accent hover:text-accent motion-safe:transition-colors"
                  >
                    {label}
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 font-mono text-xs text-muted">
          <div>
            <p>{interpolate(footer.copyright, { year, name: siteName })}</p>
            <p>{footer.builtWith}</p>
          </div>
          <a
            href={`#${topTargetId}`}
            className="group inline-flex min-h-11 items-center gap-2 rounded-full px-2 text-foreground underline-offset-4 hover:underline"
          >
            {footer.backToTop}
            <Icon
              name="arrowUp"
              className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </Container>
    </footer>
  );
}

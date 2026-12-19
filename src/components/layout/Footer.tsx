import type { Dictionary } from "@/i18n/dictionaries";
import { interpolate } from "@/lib/i18n";
import type { SocialLink } from "@/types/profile";
import { Container } from "@/components/ui/Container";
import { ExternalLink } from "@/components/ui/ExternalLink";

/** Props of {@link Footer}. */
export type FooterProps = {
  /** Dictionary of the current locale. */
  dictionary: Dictionary;
  /** Site owner's name, used in the copyright notice. */
  siteName: string;
  /** External profiles to list. */
  socialLinks: SocialLink[];
  /** Copyright year (default: current year at build time). */
  year?: number;
};

/**
 * Site footer (`<footer>` landmark): copyright notice and links to external
 * profiles, grouped in a `<nav>` with its own translated name.
 */
export function Footer({
  dictionary,
  siteName,
  socialLinks,
  year = new Date().getFullYear(),
}: FooterProps) {
  const { footer, common } = dictionary;

  return (
    <footer className="mt-16 border-t border-border">
      <Container className="flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-muted">
        <div>
          <p>{interpolate(footer.copyright, { year, name: siteName })}</p>
          <p>{footer.builtWith}</p>
        </div>
        <nav aria-label={footer.socialLabel}>
          <ul className="flex flex-wrap gap-2">
            {socialLinks.map(({ label, url }) => (
              <li key={url}>
                <ExternalLink
                  href={url}
                  newTabHint={common.externalLinkHint}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-2 font-medium text-foreground underline-offset-4 hover:underline"
                >
                  {label}
                </ExternalLink>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}

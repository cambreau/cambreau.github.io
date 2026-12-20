import { buttonStyles } from "@/components/ui/button-styles";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon } from "@/components/ui/Icon";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";
import { orderResumesByLocale } from "@/lib/resumes";
import type { ResumeFile } from "@/types/profile";

/** Props of {@link ResumeLinks}. */
export type ResumeLinksProps = {
  /** Résumés to offer, one per language. */
  resumes: readonly ResumeFile[];
  /** Current interface language; its résumé is listed first. */
  locale: Locale;
  /** Translated lead-in shown before the links (e.g. "Or read my résumé:"). */
  intro: string;
  /** Translated link text for each résumé language. */
  labels: Record<Locale, string>;
  /** Translated "(opens in a new tab)" hint. */
  newTabHint: string;
  /** Extra classes for the wrapper, merged with `cn()`. */
  className?: string;
};

/**
 * Outlined buttons opening the owner's résumés (PDF) in a new tab, styled
 * for the petrol band of the contact section. Each link declares the
 * document language (`hrefLang`) and type so assistive tech and browsers
 * know what they open.
 */
export function ResumeLinks({
  resumes,
  locale,
  intro,
  labels,
  newTabHint,
  className,
}: ResumeLinksProps) {
  if (resumes.length === 0) return null;
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-center gap-3",
        className,
      )}
    >
      <p className="w-full text-sm text-band-muted sm:w-auto">{intro}</p>
      <ul className="flex flex-wrap justify-center gap-3">
        {orderResumesByLocale(resumes, locale).map((resume) => (
          <li key={resume.href}>
            <ExternalLink
              href={resume.href}
              hrefLang={resume.language}
              type="application/pdf"
              newTabHint={newTabHint}
              className={buttonStyles({
                variant: "secondary",
                size: "sm",
                className:
                  "border-band-foreground bg-transparent text-band-foreground hover:bg-band-foreground/10",
              })}
            >
              <Icon name="fileText" className="size-4" />
              {labels[resume.language]}
            </ExternalLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

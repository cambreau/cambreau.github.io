import { Container } from "@/components/ui/Container";
import { profile } from "@/content/profile";
import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/i18n/server";
import { localize } from "@/lib/i18n";

/**
 * Home page of a locale. Temporary content: the full page (featured
 * projects, recommendations) comes in a later step.
 *
 * @param props.params Route params containing the locale.
 */
export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = await resolveLocale(params);
  const { home } = getDictionary(locale);

  return (
    <Container className="py-16">
      <p className="text-muted">{home.greeting}</p>
      <h1 className="text-4xl font-bold tracking-tight">{profile.name}</h1>
      <p className="mt-2 text-xl">{localize(profile.role, locale)}</p>
    </Container>
  );
}

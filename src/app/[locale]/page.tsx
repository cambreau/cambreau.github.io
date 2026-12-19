import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/i18n/server";

/**
 * Home page of a locale.
 *
 * @param props.params Route params containing the locale.
 */
export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const dictionary = getDictionary(await resolveLocale(params));

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold">{dictionary.nav.home}</h1>
    </main>
  );
}

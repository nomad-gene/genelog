import type { MetadataRoute } from 'next';
import { ORIGINAL_LOCALE, routing } from '@/i18n/routing';
import type { Locale } from '@/i18n/routing';
import { CATEGORIES, getSubcategories } from '@/lib/categories';
import { PATH } from '@/lib/paths';
import { getAllPostMeta, getAllSeries, getAllTags } from '@/lib/posts';
import { absoluteUrl, getLanguageAlternates, localizePath } from '@/lib/seo';

/**
 * sitemap.xml
 * Metadata Route (built at build time)
 * @returns Every public page in each locale it exists in, with hreflang alternates
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPostMeta(ORIGINAL_LOCALE);
  const latest = posts[0]?.date;

  const pages: {
    path: string;
    lastModified?: string;
    /** Locales with their own version; omitted = every locale */
    languages?: readonly Locale[];
  }[] = [
    { path: PATH.home, lastModified: latest },
    { path: PATH.pages, lastModified: latest },
    { path: PATH.archive, lastModified: latest },
    { path: PATH.series, lastModified: latest },
    { path: PATH.tags, lastModified: latest },
    { path: PATH.about },
    // Empty category pages exist but have nothing to index
    ...CATEGORIES.filter((category) =>
      posts.some((post) => post.category === category),
    ).flatMap((category) => [
      { path: PATH.category(category) },
      ...getSubcategories(category)
        .filter((subcategory) =>
          posts.some(
            (post) =>
              post.category === category && post.subcategory === subcategory,
          ),
        )
        .map((subcategory) => ({
          path: PATH.subcategory(category, subcategory),
        })),
    ]),
    ...getAllSeries().map((series) => ({
      path: PATH.seriesDetail(series.slug),
      lastModified: series.updated,
    })),
    ...getAllTags().map(({ tag }) => ({ path: PATH.tag(tag) })),
    // Untranslated locales of a post only duplicate the original, so they are left out
    ...posts.map((post) => ({
      path: post.url,
      lastModified: post.date,
      languages: post.languages,
    })),
  ];

  return pages.flatMap(
    ({ path, lastModified, languages = routing.locales }) => {
      const alternates = Object.fromEntries(
        Object.entries(getLanguageAlternates(path, languages)).map(
          ([lang, href]) => [lang, absoluteUrl(href)],
        ),
      );
      return languages.map((locale) => ({
        url: absoluteUrl(localizePath(locale, path)),
        lastModified,
        alternates: { languages: alternates },
      }));
    },
  );
}

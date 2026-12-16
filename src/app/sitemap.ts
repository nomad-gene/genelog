import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { CATEGORIES, getSubcategories } from '@/lib/categories';
import { PATH } from '@/lib/paths';
import { getAllPostMeta, getAllSeries, getAllTags } from '@/lib/posts';
import { absoluteUrl, getLanguageAlternates, localizePath } from '@/lib/seo';

/**
 * sitemap.xml
 * Metadata Route (built at build time)
 * @returns Every public page in every locale, with hreflang alternates
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPostMeta();
  const latest = posts[0]?.date;

  const pages: { path: string; lastModified?: string }[] = [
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
    ...posts.map((post) => ({ path: post.url, lastModified: post.date })),
  ];

  return pages.flatMap(({ path, lastModified }) => {
    const languages = Object.fromEntries(
      Object.entries(getLanguageAlternates(path)).map(([lang, href]) => [
        lang,
        absoluteUrl(href),
      ]),
    );
    return routing.locales.map((locale) => ({
      url: absoluteUrl(localizePath(locale, path)),
      lastModified,
      alternates: { languages },
    }));
  });
}

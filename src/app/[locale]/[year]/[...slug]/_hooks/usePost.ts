import type { Metadata } from 'next';
import { useLocale } from 'next-intl';
import { getLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { ORIGINAL_LOCALE } from '@/i18n/routing';
import type { Locale } from '@/i18n/routing';
import { compilePost } from '@/lib/mdx';
import { PATH } from '@/lib/paths';
import {
  getAdjacentPosts,
  getAllPostMeta,
  getPost,
  getSeriesPosts,
  toSeriesSlug,
} from '@/lib/posts';
import { getPageMetadata } from '@/lib/seo';

/** `slug` is the catch-all part after the year: [month, postSlug]. */
function findPost(locale: Locale, year: string, slug: string[]) {
  const [month, postSlug, ...rest] = slug;
  if (!month || !postSlug || rest.length > 0) return undefined;
  return getPost(locale, year, month, postSlug);
}

/** Every post URL, for static generation at build time. */
export function getPostStaticParams() {
  // Every post exists in every locale (untranslated ones show the original)
  return getAllPostMeta(ORIGINAL_LOCALE).map((post) => ({
    year: post.year,
    slug: [post.month, post.slug],
  }));
}

/** Title, description and Open Graph data for a post page. */
export async function getPostMetadata(
  year: string,
  slug: string[],
): Promise<Metadata> {
  const post = findPost(await getLocale(), year, slug);
  if (!post) return {};
  return getPageMetadata({
    title: post.title,
    description: post.description,
    path: post.url,
    // Untranslated locales point search engines at the original instead of a duplicate
    languages: post.languages,
    image: PATH.ogPost(post.lang, post.year, post.month, post.slug),
    article: { publishedTime: post.date, tags: post.tags },
  });
}

/**
 * Post detail data
 * Server Hook
 * @returns The post with its neighbours, series and link targets (404 if missing)
 */
export function usePost(year: string, slug: string[]) {
  const locale = useLocale();
  const post = findPost(locale, year, slug);
  if (!post) notFound();

  const { newer, older } = getAdjacentPosts(locale, post);
  const seriesPosts = post.series ? getSeriesPosts(locale, post.series) : [];
  const seriesIndex = seriesPosts.findIndex((item) => item.url === post.url);

  return {
    post,
    newer,
    older,
    seriesPosts,
    seriesIndex,
    seriesHref: post.series
      ? PATH.seriesDetail(toSeriesSlug(post.series))
      : undefined,
    /** One link per category level: slug shown (dev/language/typescript), label as its tooltip */
    categoryCrumbs: post.categoryLabels.map((label, depth) => ({
      slug: post.category[depth],
      label,
      href: PATH.category(post.category.slice(0, depth + 1)),
    })),
    tagHref: PATH.tag,
    /** Shown in the original language because no translation exists yet */
    originalOnly: post.lang !== locale,
  };
}

/** Compiled post body, the TOC built from its real heading ids, and the body's lang when it differs from the page (404 if missing). */
export async function getPostContent(year: string, slug: string[]) {
  const locale = await getLocale();
  const post = findPost(locale, year, slug);
  if (!post) notFound();
  const { content, toc } = await compilePost(post.content);
  return { content, toc, lang: post.lang !== locale ? post.lang : undefined };
}

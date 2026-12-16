import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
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
function findPost(year: string, slug: string[]) {
  const [month, postSlug, ...rest] = slug;
  if (!month || !postSlug || rest.length > 0) return undefined;
  return getPost(year, month, postSlug);
}

/** Every post URL, for static generation at build time. */
export function getPostStaticParams() {
  return getAllPostMeta().map((post) => ({
    year: post.year,
    slug: [post.month, post.slug],
  }));
}

/** Title, description and Open Graph data for a post page. */
export async function getPostMetadata(
  year: string,
  slug: string[],
): Promise<Metadata> {
  const post = findPost(year, slug);
  if (!post) return {};
  return getPageMetadata({
    title: post.title,
    description: post.description,
    path: post.url,
    image: PATH.ogPost(post.year, post.month, post.slug),
    article: { publishedTime: post.date, tags: post.tags },
  });
}

/**
 * Post detail data
 * Server Hook
 * @returns The post with its neighbours, series and link targets (404 if missing)
 */
export function usePost(year: string, slug: string[]) {
  const post = findPost(year, slug);
  if (!post) notFound();

  const { newer, older } = getAdjacentPosts(post);
  const seriesPosts = post.series ? getSeriesPosts(post.series) : [];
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
    categoryHref: PATH.category(post.category),
    subcategoryHref: PATH.subcategory(post.category, post.subcategory),
    tagHref: PATH.tag,
  };
}

/** Compiled post body and the TOC built from its real heading ids (404 if missing). */
export async function getPostContent(year: string, slug: string[]) {
  const post = findPost(year, slug);
  if (!post) notFound();
  return compilePost(post.content);
}

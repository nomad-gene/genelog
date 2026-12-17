import type { Metadata } from 'next';
import { useLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { ORIGINAL_LOCALE } from '@/i18n/routing';
import { PATH } from '@/lib/paths';
import { getAllPostMeta } from '@/lib/posts';
import { getPageMetadata } from '@/lib/seo';
import { POSTS_PER_PAGE } from '@/lib/site';

export type PageLink =
  | { type: 'page'; page: number; href: string; current: boolean }
  | { type: 'gap'; key: string };

/** Page 1 lives at /pages; the rest at /pages/[id]. */
function pageHref(page: number) {
  return page === 1 ? PATH.pages : PATH.page(page);
}

// Every locale lists every post (untranslated ones in the original), so the count is shared
function getTotalPages() {
  return Math.max(
    1,
    Math.ceil(getAllPostMeta(ORIGINAL_LOCALE).length / POSTS_PER_PAGE),
  );
}

/** Page numbers to show: all of them when few, otherwise first, last and current ±1 with gaps. */
function getPageLinks(current: number, total: number): PageLink[] {
  const pages = Array.from({ length: total }, (_, i) => i + 1).filter(
    (page) =>
      total <= 7 ||
      page === 1 ||
      page === total ||
      Math.abs(page - current) <= 1,
  );

  const links: PageLink[] = [];
  pages.forEach((page, i) => {
    if (i > 0 && page - pages[i - 1] > 1) {
      links.push({ type: 'gap', key: `gap-${page}` });
    }
    links.push({
      type: 'page',
      page,
      href: pageHref(page),
      current: page === current,
    });
  });
  return links;
}

/** Every list page number, for static generation at build time. */
export function getPostsStaticParams() {
  return Array.from({ length: getTotalPages() }, (_, i) => ({
    id: String(i + 1),
  }));
}

/** Metadata for a list page. */
export function getPostsMetadata(page: number): Promise<Metadata> {
  return getPageMetadata({
    title: page === 1 ? 'Posts' : `Posts · ${page}`,
    path: pageHref(page),
  });
}

/**
 * Paginated post list data
 * Server Hook
 * @returns Posts on the page with pagination links (404 if out of range)
 */
export function usePosts(page: number) {
  const allPosts = getAllPostMeta(useLocale());
  const totalPages = getTotalPages();
  if (!Number.isInteger(page) || page < 1 || page > totalPages) notFound();

  const start = (page - 1) * POSTS_PER_PAGE;

  return {
    posts: allPosts.slice(start, start + POSTS_PER_PAGE),
    totalCount: allPosts.length,
    page,
    totalPages,
    pageLinks: getPageLinks(page, totalPages),
    prevHref: page > 1 ? pageHref(page - 1) : undefined,
    nextHref: page < totalPages ? pageHref(page + 1) : undefined,
  };
}

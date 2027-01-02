import type { Metadata } from 'next';
import { useLocale, useTranslations } from 'next-intl';
import { getLocale, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import {
  getAllCategoryPaths,
  getCategoryChildren,
  getCategoryLabels,
  isCategoryPath,
  isInCategory,
} from '@/lib/categories';
import { PATH } from '@/lib/paths';
import { getAllPostMeta } from '@/lib/posts';
import { getPageMetadata } from '@/lib/seo';

/** Every category path in the tree, for static generation. */
export function getCategoryStaticParams() {
  return getAllCategoryPaths().map((path) => ({ path }));
}

/** Metadata for a category page. */
export async function getCategoryMetadata(slugs: string[]): Promise<Metadata> {
  if (!isCategoryPath(slugs)) return {};
  const locale = await getLocale();
  const t = await getTranslations('Category');
  const title = getCategoryLabels(slugs, locale).join(' · ');
  return getPageMetadata({
    title,
    description: t('description', { title }),
    path: PATH.category(slugs),
  });
}

/**
 * Category page data
 * Server Hook
 * @returns Title, breadcrumbs, child chips and the matching posts (404 if unknown)
 */
export function useCategory(slugs: string[]) {
  const locale = useLocale();
  const t = useTranslations('Common');
  if (!isCategoryPath(slugs)) notFound();

  const allPosts = getAllPostMeta(locale);
  const countIn = (category: readonly string[]) =>
    allPosts.filter((post) => isInCategory(post.category, category)).length;
  const posts = allPosts.filter((post) => isInCategory(post.category, slugs));
  const labels = getCategoryLabels(slugs, locale);

  // A category with children lists them; a leaf lists its siblings with itself active
  const base =
    getCategoryChildren(slugs).length > 0 ? slugs : slugs.slice(0, -1);
  const chips =
    base.length === 0
      ? []
      : [
          {
            key: 'all',
            label: t('all'),
            href: PATH.category(base),
            count: countIn(base),
            active: base.length === slugs.length,
          },
          ...getCategoryChildren(base).map((slug) => {
            const child = [...base, slug];
            return {
              key: slug,
              label: getCategoryLabels(child, locale).at(-1) ?? slug,
              href: PATH.category(child),
              count: countIn(child),
              active: child.length === slugs.length && slug === slugs.at(-1),
            };
          }),
        ];

  return {
    top: slugs[0],
    /** e.g. "dev/language", for the prompt line */
    slugPath: slugs.join('/'),
    title: labels.join(' · '),
    chips: chips.filter((chip) => chip.count > 0 || chip.active),
    posts,
  };
}

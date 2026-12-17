import type { Metadata } from 'next';
import { useLocale, useTranslations } from 'next-intl';
import { getLocale, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Locale } from '@/i18n/routing';
import {
  CATEGORIES,
  getCategoryLabel,
  getSubcategories,
  getSubcategoryLabel,
  isCategory,
  isSubcategoryOf,
} from '@/lib/categories';
import type { Category, Subcategory } from '@/lib/categories';
import { PATH } from '@/lib/paths';
import { getAllPostMeta } from '@/lib/posts';
import { getPageMetadata } from '@/lib/seo';

type Resolved = { category: Category; subcategory?: Subcategory };

/** Validates the URL segments against CATEGORY_MAP. */
function resolve(category: string, subcategory?: string): Resolved | undefined {
  if (!isCategory(category)) return undefined;
  if (subcategory === undefined) return { category };
  if (!isSubcategoryOf(category, subcategory)) return undefined;
  return { category, subcategory };
}

/** "개발" or "개발 · 프레임워크" */
function getTitle({ category, subcategory }: Resolved, locale: Locale) {
  const label = getCategoryLabel(category, locale);
  return subcategory
    ? `${label} · ${getSubcategoryLabel(category, subcategory, locale)}`
    : label;
}

/** Every top-level category, for static generation. */
export function getCategoryStaticParams() {
  return CATEGORIES.map((category) => ({ category }));
}

/** Every category/subcategory pair, for static generation. */
export function getSubcategoryStaticParams() {
  return CATEGORIES.flatMap((category) =>
    getSubcategories(category).map((subcategory) => ({
      category,
      subcategory,
    })),
  );
}

/** Metadata for a category page. */
export async function getCategoryMetadata(
  category: string,
  subcategory?: string,
): Promise<Metadata> {
  const resolved = resolve(category, subcategory);
  if (!resolved) return {};
  const locale = await getLocale();
  const t = await getTranslations('Category');
  const title = getTitle(resolved, locale);
  return getPageMetadata({
    title,
    description: t('description', { title }),
    path: resolved.subcategory
      ? PATH.subcategory(resolved.category, resolved.subcategory)
      : PATH.category(resolved.category),
  });
}

/**
 * Category page data
 * Server Hook
 * @returns Title, subcategory chips and the matching posts (404 if unknown)
 */
export function useCategory(category: string, subcategory?: string) {
  const locale = useLocale();
  const t = useTranslations('Common');
  const resolved = resolve(category, subcategory);
  if (!resolved) notFound();

  const inCategory = getAllPostMeta(locale).filter(
    (post) => post.category === resolved.category,
  );
  const posts = resolved.subcategory
    ? inCategory.filter((post) => post.subcategory === resolved.subcategory)
    : inCategory;

  const chips = [
    {
      key: 'all',
      label: t('all'),
      href: PATH.category(resolved.category),
      count: inCategory.length,
      active: resolved.subcategory === undefined,
    },
    ...getSubcategories(resolved.category).map((sub) => ({
      key: sub,
      label: getSubcategoryLabel(resolved.category, sub, locale),
      href: PATH.subcategory(resolved.category, sub),
      count: inCategory.filter((post) => post.subcategory === sub).length,
      active: resolved.subcategory === sub,
    })),
  ];

  return {
    category: resolved.category,
    title: getTitle(resolved, locale),
    chips,
    posts,
  };
}

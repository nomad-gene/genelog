import { useLocale, useTranslations } from 'next-intl';
import { CATEGORIES, getCategoryLabel } from '@/lib/categories';
import type { Category } from '@/lib/categories';
import { PATH } from '@/lib/paths';
import { getAllPostMeta } from '@/lib/posts';

/**
 * Top-level category tabs
 * Server Hook
 * @returns "All" plus one tab per category (post counts, active marked) and the tag index link
 */
export function useCategoryTabs(active?: Category) {
  const locale = useLocale();
  const t = useTranslations('Common');
  const posts = getAllPostMeta(locale);

  const tabs = [
    {
      key: 'all',
      label: t('all'),
      href: PATH.pages,
      count: posts.length,
      active: active === undefined,
    },
    ...CATEGORIES.map((category) => ({
      key: category,
      label: getCategoryLabel(category, locale),
      href: PATH.category(category),
      count: posts.filter((post) => post.category === category).length,
      active: active === category,
    })),
  ];

  return { tabs, tagsHref: PATH.tags };
}

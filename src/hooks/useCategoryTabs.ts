import { CATEGORIES, getCategoryLabel } from '@/lib/categories';
import type { Category } from '@/lib/categories';
import { PATH } from '@/lib/paths';
import { getAllPostMeta } from '@/lib/posts';

/**
 * Top-level category tabs
 * Server Hook
 * @returns "All" plus one tab per category, with post counts and the active one marked
 */
export function useCategoryTabs(active?: Category) {
  const posts = getAllPostMeta();

  return [
    {
      key: 'all',
      label: '전체',
      href: PATH.pages,
      count: posts.length,
      active: active === undefined,
    },
    ...CATEGORIES.map((category) => ({
      key: category,
      label: getCategoryLabel(category),
      href: PATH.category(category),
      count: posts.filter((post) => post.category === category).length,
      active: active === category,
    })),
  ];
}

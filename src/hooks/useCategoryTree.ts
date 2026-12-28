import { useLocale } from 'next-intl';
import type { Locale } from '@/i18n/routing';
import {
  getCategoryChildren,
  getCategoryLabels,
  isInCategory,
} from '@/lib/categories';
import type { CategoryPath } from '@/lib/categories';
import { PATH } from '@/lib/paths';
import { getAllPostMeta, getAllTags } from '@/lib/posts';
import type { PostMeta } from '@/lib/posts';

const SIDEBAR_TAG_COUNT = 10;

export type CategoryTreeNode = {
  slug: string;
  label: string;
  href: string;
  count: number;
  /** This node is the page being viewed */
  active: boolean;
  /** Starts expanded: top level, or on the way to the active node */
  open: boolean;
  children: CategoryTreeNode[];
};

function buildNodes(
  parent: CategoryPath,
  posts: PostMeta[],
  active: CategoryPath,
  locale: Locale,
): CategoryTreeNode[] {
  return getCategoryChildren(parent)
    .map((slug) => {
      const path = [...parent, slug];
      const onActivePath = active.length > 0 && isInCategory(active, path);
      return {
        slug,
        label: getCategoryLabels(path, locale).at(-1) ?? slug,
        href: PATH.category(path),
        count: posts.filter((post) => isInCategory(post.category, path)).length,
        active: onActivePath && active.length === path.length,
        open:
          parent.length === 0 || (onActivePath && active.length > path.length),
        children: buildNodes(path, posts, active, locale),
      };
    })
    .filter((node) => node.count > 0 || node.active);
}

/**
 * Category tree for the sidebar
 * Server Hook
 * @returns Every category with post counts and open/active state, the total, and the most used tags
 */
export function useCategoryTree(active: CategoryPath = []) {
  const locale = useLocale();
  const posts = getAllPostMeta(locale);

  return {
    total: posts.length,
    allHref: PATH.pages,
    nodes: buildNodes([], posts, active, locale),
    tags: getAllTags()
      .slice(0, SIDEBAR_TAG_COUNT)
      .map(({ tag }) => ({ tag, href: PATH.tag(tag) })),
  };
}

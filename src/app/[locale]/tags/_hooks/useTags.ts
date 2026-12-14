import { PATH } from '@/lib/paths';
import { getAllTags } from '@/lib/posts';

/**
 * All tags data
 * Server Hook
 * @returns Every tag with its post count and link, most used first
 */
export function useTags() {
  const tags = getAllTags().map(({ tag, count }) => ({
    tag,
    count,
    href: PATH.tag(tag),
  }));

  return { tags };
}

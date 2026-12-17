import { useLocale } from 'next-intl';
import type { Locale } from '@/i18n/routing';
import { getAllPostMeta } from '@/lib/posts';

/**
 * Archive data
 * Server Hook
 * @returns Every post grouped by year, newest year and post first
 */
export function useArchive() {
  const posts = getAllPostMeta(useLocale());
  const years: {
    year: string;
    posts: {
      title: string;
      url: string;
      date: string;
      day: string;
      lang: Locale;
    }[];
  }[] = [];

  for (const post of posts) {
    let group = years.at(-1);
    if (group?.year !== post.year) {
      group = { year: post.year, posts: [] };
      years.push(group);
    }
    group.posts.push({
      title: post.title,
      url: post.url,
      date: post.date,
      lang: post.lang,
      // MM.DD; the year is already the group heading
      day: post.date.slice(5).replace('-', '.'),
    });
  }

  return { total: posts.length, years };
}

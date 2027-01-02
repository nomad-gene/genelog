import { useLocale } from 'next-intl';
import { PATH } from '@/lib/paths';
import { getAllPostMeta, getAllSeries, getAllTags } from '@/lib/posts';
import type { PostMeta } from '@/lib/posts';
import { SITE_CONFIG } from '@/lib/site';

const HOME_LATEST_COUNT = 6;
const HOME_PICK_COUNT = 3;
const HOME_SERIES_COUNT = 4;

/** "dev/language/typescript" style path for a post's category. */
const categoryPath = (post: PostMeta) => post.category.join('/');

/**
 * Home data
 * Server Hook
 * @returns Data for the home sections
 */
export function useHome() {
  const locale = useLocale();
  const posts = getAllPostMeta(locale);
  const allSeries = getAllSeries();

  const picks = posts
    .slice(HOME_LATEST_COUNT)
    .filter((post) => post.pick)
    .slice(0, HOME_PICK_COUNT)
    .map((post, index) => ({
      url: post.url,
      no: String(index + 1).padStart(2, '0'),
      title: post.title,
      lang: post.lang,
      category: categoryPath(post),
    }));

  const series = allSeries.slice(0, HOME_SERIES_COUNT).map((item) => ({
    ...item,
    href: PATH.seriesDetail(item.slug),
  }));

  return {
    profileImage: SITE_CONFIG.profileImage,
    indexLinks: [
      { href: PATH.pages, label: 'Posts', count: posts.length },
      { href: PATH.series, label: 'Series', count: allSeries.length },
      { href: PATH.tags, label: 'Tags', count: getAllTags().length },
    ],
    latestPosts: posts.slice(0, HOME_LATEST_COUNT),
    picks,
    series,
  };
}

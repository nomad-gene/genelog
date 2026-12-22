import { useLocale, useTranslations } from 'next-intl';
import { PATH } from '@/lib/paths';
import { getAllPostMeta, getAllSeries } from '@/lib/posts';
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
  const t = useTranslations('Site');
  const { motto, profileImage, name } = SITE_CONFIG;
  const posts = getAllPostMeta(locale);

  // The first word is repeated at the end so the vertical cycle loops seamlessly.
  const mottoWords = [...motto.words, motto.words[0]];

  const picks = posts
    .filter((post) => post.pick)
    .slice(0, HOME_PICK_COUNT)
    .map((post, index) => ({
      url: post.url,
      no: String(index + 1).padStart(2, '0'),
      title: post.title,
      lang: post.lang,
      category: categoryPath(post),
    }));

  // Bar length is relative to the longest series.
  const allSeries = getAllSeries();
  const maxSeriesCount = Math.max(1, ...allSeries.map((item) => item.count));
  const series = allSeries.slice(0, HOME_SERIES_COUNT).map((item) => ({
    ...item,
    href: PATH.seriesDetail(item.slug),
    percent: Math.round((item.count / maxSeriesCount) * 100),
  }));

  return {
    mottoLead: motto.lead,
    mottoWords,
    orbitText: motto.orbit,
    intro: t('intro'),
    profileImage,
    profileAlt: `${name} profile`,
    latestPosts: posts.slice(0, HOME_LATEST_COUNT),
    picks,
    series,
  };
}

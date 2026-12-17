import { useLocale, useTranslations } from 'next-intl';
import { PATH } from '@/lib/paths';
import {
  getAllPostMeta,
  getAllSeries,
  getAllTags,
  getSeriesPosts,
} from '@/lib/posts';
import type { PostMeta } from '@/lib/posts';
import { SITE_CONFIG } from '@/lib/site';

const HOME_RECENT_COUNT = 5;
const HOME_PICK_COUNT = 3;
const HOME_SERIES_COUNT = 4;
const HOME_TICKER_COUNT = 16;

/** "dev/framework" style label for a post's category. */
const categoryLabel = (post: PostMeta) =>
  `${post.categoryLabel} / ${post.subcategoryLabel}`;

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

  // Most used tags; rendered twice so the marquee can translate -50% and wrap without a gap.
  const tags = getAllTags()
    .slice(0, HOME_TICKER_COUNT)
    .map(({ tag }) => `#${tag}`);
  const tickerWords = [...tags, ...tags];

  // The newest post gets the big card; Recent continues from the next one.
  const [latest, ...rest] = posts;
  const latestSeriesPosts = latest?.series
    ? getSeriesPosts(locale, latest.series)
    : [];
  const latestSeriesIndex =
    latestSeriesPosts.findIndex((post) => post.url === latest?.url) + 1;

  const picks = posts
    .filter((post) => post.pick)
    .slice(0, HOME_PICK_COUNT)
    .map((post, index) => ({
      url: post.url,
      no: String(index + 1).padStart(2, '0'),
      title: post.title,
      lang: post.lang,
      category: categoryLabel(post),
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
    tickerWords,
    latest,
    latestLabel:
      latest?.series && latestSeriesPosts.length > 1
        ? `series · ${latest.series} ${latestSeriesIndex}/${latestSeriesPosts.length}`
        : latest && categoryLabel(latest),
    picks,
    recentPosts: rest.slice(0, HOME_RECENT_COUNT),
    series,
  };
}

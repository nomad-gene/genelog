import { useLocale } from 'next-intl';
import { PATH } from '@/lib/paths';
import { getAllSeries, getSeriesPosts } from '@/lib/posts';

const PREVIEW_COUNT = 3;

/**
 * Series index data
 * Server Hook
 * @returns Every series with its link, part count and the first few part titles
 */
export function useSeries() {
  const locale = useLocale();
  const series = getAllSeries().map((item) => {
    const parts = getSeriesPosts(locale, item.name);
    return {
      ...item,
      href: PATH.seriesDetail(item.slug),
      started: parts[0]?.date,
      preview: parts
        .slice(0, PREVIEW_COUNT)
        .map(({ title, url }) => ({ title, url })),
      more: Math.max(0, parts.length - PREVIEW_COUNT),
    };
  });

  return { series };
}

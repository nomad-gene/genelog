import type { Metadata } from 'next';
import { useLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { PATH } from '@/lib/paths';
import { getAllSeries, getSeriesPosts } from '@/lib/posts';
import { getPageMetadata } from '@/lib/seo';

/** Route params may arrive percent-encoded (Korean slugs) and in any Unicode form. */
function decodeSlug(slug: string) {
  try {
    return decodeURIComponent(slug).normalize('NFC');
  } catch {
    return slug.normalize('NFC');
  }
}

function findSeries(slugParam: string) {
  const slug = decodeSlug(slugParam);
  return getAllSeries().find((series) => series.slug === slug);
}

/** Every series slug, for static generation. */
export function getSeriesStaticParams() {
  return getAllSeries().map(({ slug }) => ({ slug }));
}

/** Metadata for a series page. */
export async function getSeriesMetadata(slug: string): Promise<Metadata> {
  const series = findSeries(slug);
  if (!series) return {};
  const t = await getTranslations('Series');
  return getPageMetadata({
    title: t('title', { name: series.name }),
    description: t('description', { name: series.name, count: series.count }),
    path: PATH.seriesDetail(series.slug),
  });
}

/**
 * Series detail data
 * Server Hook
 * @returns The series and its parts from part 1 (404 if unknown)
 */
export function useSeriesDetail(slugParam: string) {
  const series = findSeries(slugParam);
  if (!series) notFound();

  const parts = getSeriesPosts(useLocale(), series.name);

  return {
    series,
    parts,
    started: parts[0]?.date,
    allSeriesHref: PATH.series,
  };
}

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PATH } from '@/lib/paths';
import { getAllSeries, getSeriesPosts } from '@/lib/posts';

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

/** Title for a series page. */
export function getSeriesMetadata(slug: string): Metadata {
  const series = findSeries(slug);
  return series ? { title: `${series.name} 시리즈` } : {};
}

/**
 * Series detail data
 * Server Hook
 * @returns The series and its parts from part 1 (404 if unknown)
 */
export function useSeriesDetail(slugParam: string) {
  const series = findSeries(slugParam);
  if (!series) notFound();

  const parts = getSeriesPosts(series.name);

  return {
    series,
    parts,
    started: parts[0]?.date,
    allSeriesHref: PATH.series,
  };
}

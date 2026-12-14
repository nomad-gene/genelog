import type { Metadata } from 'next';
import { ParentViewComponent } from './_components';
import {
  getSeriesMetadata,
  getSeriesStaticParams,
} from './_hooks/useSeriesDetail';

type SeriesDetailPageProps = {
  params: Promise<{ slug: string }>;
};

// Only existing series are valid; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return getSeriesStaticParams();
}

export async function generateMetadata({
  params,
}: SeriesDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  return getSeriesMetadata(slug);
}

/**
 * Series detail route
 * Server Component
 * @returns Parts of one series in order
 */
export default async function SeriesDetailPage({
  params,
}: SeriesDetailPageProps) {
  const { slug } = await params;
  return <ParentViewComponent slug={slug} />;
}

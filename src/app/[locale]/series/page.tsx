import type { Metadata } from 'next';
import { PATH } from '@/lib/paths';
import { getPageMetadata } from '@/lib/seo';
import { ParentViewComponent } from './_components';

export function generateMetadata(): Promise<Metadata> {
  return getPageMetadata({ title: 'Series', path: PATH.series });
}

/**
 * Series index route
 * Server Component
 * @returns Series index page
 */
export default function SeriesPage() {
  return <ParentViewComponent />;
}

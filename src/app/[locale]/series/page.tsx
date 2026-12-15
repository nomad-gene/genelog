import type { Metadata } from 'next';
import { ParentViewComponent } from './_components';

export const metadata: Metadata = { title: 'Series' };

/**
 * Series index route
 * Server Component
 * @returns Series index page
 */
export default function SeriesPage() {
  return <ParentViewComponent />;
}

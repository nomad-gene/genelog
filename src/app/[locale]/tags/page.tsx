import type { Metadata } from 'next';
import { PATH } from '@/lib/paths';
import { getPageMetadata } from '@/lib/seo';
import { ParentViewComponent } from './_components';

export function generateMetadata(): Promise<Metadata> {
  return getPageMetadata({ title: 'Tags', path: PATH.tags });
}

/**
 * All tags route
 * Server Component
 * @returns Tag index page
 */
export default function TagsPage() {
  return <ParentViewComponent />;
}

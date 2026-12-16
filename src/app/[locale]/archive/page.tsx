import type { Metadata } from 'next';
import { PATH } from '@/lib/paths';
import { getPageMetadata } from '@/lib/seo';
import { ParentViewComponent } from './_components';

export function generateMetadata(): Promise<Metadata> {
  return getPageMetadata({ title: 'Archive', path: PATH.archive });
}

/**
 * Archive route
 * Server Component
 * @returns Archive page
 */
export default function ArchivePage() {
  return <ParentViewComponent />;
}

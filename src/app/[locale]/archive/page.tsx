import type { Metadata } from 'next';
import { ParentViewComponent } from './_components';

export const metadata: Metadata = { title: 'Archive' };

/**
 * Archive route
 * Server Component
 * @returns Archive page
 */
export default function ArchivePage() {
  return <ParentViewComponent />;
}

import type { Metadata } from 'next';
import { ParentViewComponent } from './_components';

export const metadata: Metadata = { title: 'Tags' };

/**
 * All tags route
 * Server Component
 * @returns Tag index page
 */
export default function TagsPage() {
  return <ParentViewComponent />;
}

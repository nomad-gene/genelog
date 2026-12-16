import type { Metadata } from 'next';
import { PATH } from '@/lib/paths';
import { getPageMetadata } from '@/lib/seo';
import { ParentViewComponent } from './_components';

export function generateMetadata(): Promise<Metadata> {
  return getPageMetadata({ path: PATH.home });
}

/**
 * Home route
 * Server Component
 * @returns Home page
 */
export default function Home() {
  return <ParentViewComponent />;
}

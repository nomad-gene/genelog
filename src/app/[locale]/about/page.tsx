import type { Metadata } from 'next';
import { PATH } from '@/lib/paths';
import { getPageMetadata } from '@/lib/seo';
import { ParentViewComponent } from './_components';

export function generateMetadata(): Promise<Metadata> {
  return getPageMetadata({ title: 'About', path: PATH.about });
}

/**
 * About route
 * Server Component
 * @returns About page
 */
export default function AboutPage() {
  return <ParentViewComponent />;
}

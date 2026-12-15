import type { Metadata } from 'next';
import { ParentViewComponent } from './_components';

export const metadata: Metadata = { title: 'About' };

/**
 * About route
 * Server Component
 * @returns About page
 */
export default function AboutPage() {
  return <ParentViewComponent />;
}

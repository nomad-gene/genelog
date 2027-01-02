import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { ABOUT } from '@/lib/about';
import { PATH } from '@/lib/paths';
import { getPageMetadata } from '@/lib/seo';
import { ParentViewComponent } from './_components';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('About');
  return getPageMetadata({
    title: 'About',
    path: PATH.about,
    description: t('description', { name: ABOUT.name }),
  });
}

/**
 * About route
 * Server Component
 * @returns About page
 */
export default function AboutPage() {
  return <ParentViewComponent />;
}

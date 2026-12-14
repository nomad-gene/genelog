import type { Metadata } from 'next';
import { ParentViewComponent } from '../_components';
import {
  getCategoryMetadata,
  getCategoryStaticParams,
} from '../_hooks/useCategory';

type CategoryPageProps = {
  params: Promise<{ category: string }>;
};

// Only categories in CATEGORY_MAP are valid; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return getCategoryStaticParams();
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  return getCategoryMetadata(category);
}

/**
 * Category route
 * Server Component
 * @returns Posts in a top-level category
 */
export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  return <ParentViewComponent category={category} />;
}

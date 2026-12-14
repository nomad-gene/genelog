import type { Metadata } from 'next';
import { ParentViewComponent } from '../../_components';
import {
  getCategoryMetadata,
  getSubcategoryStaticParams,
} from '../../_hooks/useCategory';

type SubcategoryPageProps = {
  params: Promise<{ category: string; subcategory: string }>;
};

// Only pairs in CATEGORY_MAP are valid; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return getSubcategoryStaticParams();
}

export async function generateMetadata({
  params,
}: SubcategoryPageProps): Promise<Metadata> {
  const { category, subcategory } = await params;
  return getCategoryMetadata(category, subcategory);
}

/**
 * Subcategory route
 * Server Component
 * @returns Posts in a subcategory
 */
export default async function SubcategoryPage({
  params,
}: SubcategoryPageProps) {
  const { category, subcategory } = await params;
  return <ParentViewComponent category={category} subcategory={subcategory} />;
}

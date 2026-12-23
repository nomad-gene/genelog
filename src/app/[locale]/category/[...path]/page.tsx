import type { Metadata } from 'next';
import { ParentViewComponent } from '../_components';
import {
  getCategoryMetadata,
  getCategoryStaticParams,
} from '../_hooks/useCategory';

type CategoryPageProps = {
  params: Promise<{ path: string[] }>;
};

// Only paths in the category tree are valid; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return getCategoryStaticParams();
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { path } = await params;
  return getCategoryMetadata(path);
}

/**
 * Category route (any depth)
 * Server Component
 * @returns Posts in a category, e.g. /category/dev/language/typescript
 */
export default async function CategoryPage({ params }: CategoryPageProps) {
  const { path } = await params;
  return <ParentViewComponent path={path} />;
}

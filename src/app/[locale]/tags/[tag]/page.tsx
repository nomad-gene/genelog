import type { Metadata } from 'next';
import { ParentViewComponent } from './_components';
import { getTagMetadata, getTagStaticParams } from './_hooks/useTag';

type TagPageProps = {
  params: Promise<{ tag: string }>;
};

// Only tags used by a post are valid; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return getTagStaticParams();
}

export async function generateMetadata({
  params,
}: TagPageProps): Promise<Metadata> {
  const { tag } = await params;
  return getTagMetadata(tag);
}

/**
 * Tag route
 * Server Component
 * @returns Posts with one tag
 */
export default async function TagPage({ params }: TagPageProps) {
  const { tag } = await params;
  return <ParentViewComponent tag={tag} />;
}

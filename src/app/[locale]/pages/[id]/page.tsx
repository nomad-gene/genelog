import type { Metadata } from 'next';
import { ParentViewComponent } from '../_components';
import { getPostsMetadata, getPostsStaticParams } from '../_hooks/usePosts';

type PostsPageProps = {
  params: Promise<{ id: string }>;
};

// Only existing page numbers are valid; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return getPostsStaticParams();
}

export async function generateMetadata({
  params,
}: PostsPageProps): Promise<Metadata> {
  const { id } = await params;
  return getPostsMetadata(Number(id));
}

/**
 * Post list route, numbered page
 * Server Component
 * @returns One page of all posts
 */
export default async function PostsNumberedPage({ params }: PostsPageProps) {
  const { id } = await params;
  return <ParentViewComponent page={Number(id)} />;
}

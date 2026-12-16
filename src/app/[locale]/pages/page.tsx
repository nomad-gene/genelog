import type { Metadata } from 'next';
import { ParentViewComponent } from './_components';
import { getPostsMetadata } from './_hooks/usePosts';

export function generateMetadata(): Promise<Metadata> {
  return getPostsMetadata(1);
}

/**
 * Post list route, page 1
 * Server Component
 * @returns First page of all posts
 */
export default function PostsPage() {
  return <ParentViewComponent page={1} />;
}

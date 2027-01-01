import type { ReactNode } from 'react';
import { getPostContent } from '../_hooks/usePost';
import { PostReadingTools } from './PostReadingTools';

type PostTocProps = { year: string; slug: string[]; children: ReactNode };

/**
 * Table of contents
 * Server Component
 * @returns Body column wrapped in the reading tools, which share one current heading
 */
export async function PostToc({ year, slug, children }: PostTocProps) {
  const { toc } = await getPostContent(year, slug);
  return (
    // Keyed by post, so reading state resets on client navigation
    <PostReadingTools key={[year, ...slug].join('/')} items={toc}>
      {children}
    </PostReadingTools>
  );
}

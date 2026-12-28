import type { ReactNode } from 'react';
import { getPostContent } from '../_hooks/usePost';
import { ReadingTools } from './ReadingTools';

type PostTocProps = { year: string; slug: string[]; children: ReactNode };

/** Share the current heading between the sticky, inline and floating TOCs. */
export async function PostToc({ year, slug, children }: PostTocProps) {
  const { toc } = await getPostContent(year, slug);
  return (
    <ReadingTools key={[year, ...slug].join('/')} items={toc}>
      {children}
    </ReadingTools>
  );
}

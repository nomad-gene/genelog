import { notFound } from 'next/navigation';
import { renderOgCard } from '@/lib/og';
import { getAllPostMeta } from '@/lib/posts';

type OgPostParams = { year: string; month: string; slug: string };

// One PNG per post, all rendered at build time
export const dynamicParams = false;

export function generateStaticParams(): OgPostParams[] {
  return getAllPostMeta().map(({ year, month, slug }) => ({
    year,
    month,
    slug,
  }));
}

/**
 * Post share card
 * Route Handler
 * @returns 1200×630 PNG with the post title, category, date and tags
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<OgPostParams> },
) {
  const { year, month, slug } = await params;
  const post = getAllPostMeta().find(
    (item) => item.year === year && item.month === month && item.slug === slug,
  );
  if (!post) notFound();

  const tags = post.tags.slice(0, 3).map((tag) => `#${tag}`);
  return renderOgCard({
    eyebrow: `${post.categoryLabel} / ${post.subcategoryLabel}`,
    title: post.title,
    footer: [post.date, ...tags].join('  '),
  });
}

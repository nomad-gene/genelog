import { notFound } from 'next/navigation';
import { ORIGINAL_LOCALE, isLocale } from '@/i18n/routing';
import { renderOgCard } from '@/lib/og';
import { getAllPostMeta, getPost } from '@/lib/posts';

type OgPostParams = {
  locale: string;
  year: string;
  month: string;
  slug: string;
};

// One PNG per post and language it is written in, all rendered at build time
export const dynamicParams = false;

export function generateStaticParams(): OgPostParams[] {
  return getAllPostMeta(ORIGINAL_LOCALE).flatMap(
    ({ year, month, slug, languages }) =>
      languages.map((locale) => ({ locale, year, month, slug })),
  );
}

/**
 * Post share card
 * Route Handler
 * @returns 1200×630 PNG with the post title, category, date and tags in the given language
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<OgPostParams> },
) {
  const { locale, year, month, slug } = await params;
  if (!isLocale(locale)) notFound();
  const post = getPost(locale, year, month, slug);
  // Only languages the post is really written in get a card
  if (!post || post.lang !== locale) notFound();

  const tags = post.tags.slice(0, 3).map((tag) => `#${tag}`);
  return renderOgCard({
    locale,
    eyebrow: `${post.categoryLabel} / ${post.subcategoryLabel}`,
    title: post.title,
    footer: [post.date, ...tags].join('  '),
  });
}

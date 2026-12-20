import MiniSearch from 'minisearch';
import { notFound } from 'next/navigation';
import { isLocale, routing } from '@/i18n/routing';
import { getAllPosts } from '@/lib/posts';
import {
  SEARCH_INDEX_OPTIONS,
  type SearchDoc,
  toSearchText,
} from '@/lib/search';

// One index per locale, built once at build time
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/**
 * Search index for one locale
 * Route Handler
 * @returns Serialized MiniSearch index of every published post, as seen from that locale
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const index = new MiniSearch<SearchDoc>(SEARCH_INDEX_OPTIONS);
  index.addAll(
    getAllPosts(locale).map((post) => ({
      id: post.url,
      title: post.title,
      description: post.description,
      date: post.date,
      tags: post.tags,
      category: `${post.categoryLabel} ${post.subcategoryLabel}`,
      body: toSearchText(post.content),
    })),
  );
  // MiniSearch serializes itself through toJSON
  return Response.json(index);
}

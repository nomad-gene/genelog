import type { Metadata } from 'next';
import { useLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { PATH } from '@/lib/paths';
import { getAllPostMeta, getAllTags } from '@/lib/posts';
import { getPageMetadata } from '@/lib/seo';

/** Route params may arrive percent-encoded and in any Unicode form; match stored NFC tags. */
function decodeTag(tag: string) {
  try {
    return decodeURIComponent(tag).normalize('NFC');
  } catch {
    return tag.normalize('NFC');
  }
}

/** Every tag in use, for static generation. */
export function getTagStaticParams() {
  return getAllTags().map(({ tag }) => ({ tag }));
}

/** Metadata for a tag page. */
export async function getTagMetadata(tagParam: string): Promise<Metadata> {
  const tag = decodeTag(tagParam);
  const t = await getTranslations('Tags');
  return getPageMetadata({
    title: `#${tag}`,
    description: t('description', { tag }),
    path: PATH.tag(tag),
  });
}

/**
 * Tag page data
 * Server Hook
 * @returns The tag and its posts, newest first (404 if no post uses it)
 */
export function useTag(tagParam: string) {
  const tag = decodeTag(tagParam);
  const posts = getAllPostMeta(useLocale()).filter((post) =>
    post.tags.includes(tag),
  );
  if (posts.length === 0) notFound();

  return { tag, posts, allTagsHref: PATH.tags };
}

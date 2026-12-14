import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { cache } from 'react';
import {
  CATEGORIES,
  getCategoryLabel,
  getSubcategories,
  getSubcategoryLabel,
  isCategory,
  isSubcategoryOf,
} from './categories';
import type { Category, Subcategory } from './categories';
import { PATH } from './paths';

const POSTS_DIR = path.join(process.cwd(), 'content', 'posts');
const POST_EXT = '.mdx';
/** Korean reads at roughly 500 characters per minute. */
const CHARS_PER_MINUTE = 500;
/**
 * Lowercase letters (Korean/Japanese included), digits and dashes.
 * Lm/M cover modifier letters and marks such as the Japanese "ー".
 */
const TAG_PATTERN =
  /^[\p{Ll}\p{Lo}\p{Lm}\p{M}\p{N}]+(?:-[\p{Ll}\p{Lo}\p{Lm}\p{M}\p{N}]+)*$/u;

export type PostFrontmatter = {
  title: string;
  /** YYYY-MM-DD */
  date: string;
  description: string;
  category: Category;
  subcategory: Subcategory;
  tags: string[];
  series?: string;
  pick?: boolean;
  thumbnail?: string;
  draft?: boolean;
};

export type PostMeta = PostFrontmatter & {
  year: string;
  month: string;
  slug: string;
  /** e.g. `/2026/12/my-post` */
  url: string;
  /** Display labels, e.g. 개발 / 프레임워크 */
  categoryLabel: string;
  subcategoryLabel: string;
  readingMinutes: number;
};

export type Post = PostMeta & {
  /** MDX body without frontmatter */
  content: string;
};

function toDateString(value: unknown, file: string): string {
  // gray-matter (js-yaml) turns unquoted dates into Date objects
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }
  throw new Error(`[posts] ${file}: "date" must be YYYY-MM-DD`);
}

function requireString(
  data: Record<string, unknown>,
  key: string,
  file: string,
) {
  const value = data[key];
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`[posts] ${file}: "${key}" is required`);
  }
  return value;
}

function parseFrontmatter(
  data: Record<string, unknown>,
  file: string,
): PostFrontmatter {
  const category = requireString(data, 'category', file);
  if (!isCategory(category)) {
    throw new Error(
      `[posts] ${file}: unknown category "${category}" (use ${CATEGORIES.join(' | ')})`,
    );
  }
  const subcategory = requireString(data, 'subcategory', file);
  if (!isSubcategoryOf(category, subcategory)) {
    throw new Error(
      `[posts] ${file}: subcategory "${subcategory}" is not under "${category}" (use ${getSubcategories(category).join(' | ')})`,
    );
  }

  const rawTags = data.tags ?? [];
  if (
    !Array.isArray(rawTags) ||
    rawTags.some((tag) => typeof tag !== 'string')
  ) {
    throw new Error(`[posts] ${file}: "tags" must be a list of strings`);
  }
  // NFC so composed and decomposed forms (e.g. が vs か+゛) are the same tag
  const tags = (rawTags as string[]).map((tag) => tag.normalize('NFC'));
  // Tags become URLs (/tags/<tag>), so keep them to lowercase letters, digits and "-"
  const badTag = tags.find((tag) => !TAG_PATTERN.test(tag));
  if (badTag !== undefined) {
    throw new Error(
      `[posts] ${file}: tag "${badTag}" must be lowercase letters, digits or "-" (e.g. next-js)`,
    );
  }

  return {
    title: requireString(data, 'title', file),
    date: toDateString(data.date, file),
    description: requireString(data, 'description', file),
    category,
    subcategory,
    tags,
    series:
      typeof data.series === 'string'
        ? data.series.normalize('NFC')
        : undefined,
    pick: data.pick === true,
    thumbnail: parseThumbnail(data.thumbnail, file),
    draft: data.draft === true,
  };
}

/** Thumbnails are files under /public, so the path must start with "/". */
function parseThumbnail(value: unknown, file: string) {
  if (value === undefined) return undefined;
  if (typeof value !== 'string' || !value.startsWith('/')) {
    throw new Error(
      `[posts] ${file}: "thumbnail" must be a path under /public, e.g. /images/posts/foo.webp`,
    );
  }
  return value;
}

function estimateReadingMinutes(content: string) {
  const chars = content.replace(/\s+/g, '').length;
  return Math.max(1, Math.round(chars / CHARS_PER_MINUTE));
}

/** Lists `YYYY/MM/<slug>.mdx` paths relative to POSTS_DIR. */
function listPostFiles(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR, { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith(POST_EXT))
    .map((file) => file.split(path.sep).join('/'));
}

function readPost(relativePath: string): Post {
  const match = /^(\d{4})\/(\d{2})\/([a-z0-9-]+)\.mdx$/.exec(relativePath);
  if (!match) {
    throw new Error(
      `[posts] ${relativePath}: must live at YYYY/MM/<kebab-case-slug>.mdx`,
    );
  }
  const [, year, month, slug] = match;

  const raw = fs.readFileSync(path.join(POSTS_DIR, relativePath), 'utf8');
  const { data, content } = matter(raw);
  const frontmatter = parseFrontmatter(data, relativePath);

  if (!frontmatter.date.startsWith(`${year}-${month}`)) {
    throw new Error(
      `[posts] ${relativePath}: date ${frontmatter.date} does not match folder ${year}/${month}`,
    );
  }

  return {
    ...frontmatter,
    year,
    month,
    slug,
    url: PATH.post(year, month, slug),
    categoryLabel: getCategoryLabel(frontmatter.category),
    subcategoryLabel: getSubcategoryLabel(
      frontmatter.category,
      frontmatter.subcategory,
    ),
    readingMinutes: estimateReadingMinutes(content),
    content,
  };
}

const isVisible = (post: PostMeta) =>
  !post.draft || process.env.NODE_ENV !== 'production';

/** All posts, newest first. Drafts are shown only in development. */
export const getAllPosts = cache((): Post[] =>
  listPostFiles()
    .map(readPost)
    .filter(isVisible)
    .toSorted(
      (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug),
    ),
);

/** Same as getAllPosts without the MDX body, for lists. */
export const getAllPostMeta = cache((): PostMeta[] =>
  getAllPosts().map(({ content: _content, ...meta }) => meta),
);

export const getPost = cache(
  (year: string, month: string, slug: string): Post | undefined =>
    getAllPosts().find(
      (post) =>
        post.year === year && post.month === month && post.slug === slug,
    ),
);

/** Previous (older) and next (newer) posts around the given one. */
export function getAdjacentPosts(post: PostMeta) {
  const posts = getAllPostMeta();
  const index = posts.findIndex((item) => item.url === post.url);
  return {
    newer: index > 0 ? posts[index - 1] : undefined,
    older: index >= 0 ? posts[index + 1] : undefined,
  };
}

/** Posts in the same series, oldest first (part 1 → part N). */
export function getSeriesPosts(series: string): PostMeta[] {
  return getAllPostMeta()
    .filter((post) => post.series === series)
    .toReversed();
}

export type SeriesSummary = {
  name: string;
  /** URL segment for /series/[slug] */
  slug: string;
  count: number;
  /** Date of the newest post in the series */
  updated: string;
};

/** URL-safe series slug: letters and digits only (Korean kept), everything else → "-". */
export function toSeriesSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');
}

/** Every series with its post count, most recently updated first. */
export const getAllSeries = cache((): SeriesSummary[] => {
  const map = new Map<string, SeriesSummary>();
  // Posts are newest first, so the first hit of each series is its latest post
  for (const post of getAllPostMeta()) {
    if (!post.series) continue;
    const entry = map.get(post.series);
    if (entry) entry.count += 1;
    else {
      map.set(post.series, {
        name: post.series,
        slug: toSeriesSlug(post.series),
        count: 1,
        updated: post.date,
      });
    }
  }
  // Names that differ only by case/spacing would share one URL; fail the build instead
  const bySlug = new Map<string, string>();
  for (const { name, slug } of map.values()) {
    if (!slug) {
      throw new Error(
        `[posts] series "${name}" needs at least one letter or digit`,
      );
    }
    const other = bySlug.get(slug);
    if (other) {
      throw new Error(
        `[posts] series "${name}" and "${other}" map to the same slug "${slug}"; use one spelling`,
      );
    }
    bySlug.set(slug, name);
  }

  return [...map.values()];
});

/** Every tag with its post count, most used first. */
export const getAllTags = cache((): { tag: string; count: number }[] => {
  const counts = new Map<string, number>();
  for (const post of getAllPostMeta()) {
    // A tag repeated within one post still counts once
    for (const tag of new Set(post.tags)) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .toSorted((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
});

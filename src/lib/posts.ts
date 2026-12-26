import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { cache } from 'react';
import { ORIGINAL_LOCALE, isLocale, routing } from '@/i18n/routing';
import type { Locale } from '@/i18n/routing';
import {
  MIN_POST_DEPTH,
  getCategoryChildren,
  getCategoryLabels,
  isCategoryPath,
} from './categories';
import type { CategoryPath } from './categories';
import { isMediaRef, resolveMedia } from './media';
import { PATH } from './paths';

const POSTS_DIR = path.join(process.cwd(), 'content', 'posts');
const POST_EXT = '.mdx';
/** Korean and Japanese read at roughly 500 characters per minute, English at ~200 words. */
const CHARS_PER_MINUTE = 500;
const WORDS_PER_MINUTE = 200;
/** Frontmatter a translation file may set; everything else comes from the original. */
const TRANSLATION_KEYS = new Set(['title', 'description', 'draft']);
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
  /** Slugs from the top, from `category: dev/language/typescript` */
  category: CategoryPath;
  tags: string[];
  series?: string;
  pick?: boolean;
  thumbnail?: string;
  draft?: boolean;
};

/** A post as written in the original language, before any locale is applied. */
type PostSource = PostFrontmatter & {
  year: string;
  month: string;
  slug: string;
  /** e.g. `/2026/12/my-post` */
  url: string;
  content: string;
};

/** Title, description and body from `<slug>.<locale>.mdx`. */
type PostTranslation = {
  title: string;
  description: string;
  content: string;
  draft: boolean;
};

/** A post as seen from one locale: translated when a translation exists, otherwise the original. */
export type PostMeta = Omit<PostSource, 'content'> & {
  /** Language the title, description and body are written in */
  lang: Locale;
  /** Every language the post can be read in, original first */
  languages: Locale[];
  /** Display labels of every category level in the viewing locale, e.g. ['개발', '언어', 'TypeScript'] */
  categoryLabels: string[];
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
  if (data.subcategory !== undefined) {
    throw new Error(
      `[posts] ${file}: "subcategory" was merged into "category"; write the whole path, e.g. category: dev/language/typescript`,
    );
  }
  const category = parseCategory(requireString(data, 'category', file), file);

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

/** "dev/language/typescript" → its slugs, checked against the category tree. */
function parseCategory(value: string, file: string): CategoryPath {
  const slugs = value.split('/');
  if (slugs.length < MIN_POST_DEPTH || !isCategoryPath(slugs)) {
    // Point at the first level that went wrong and list what is allowed there
    const depth = slugs.findIndex(
      (_, index) => !isCategoryPath(slugs.slice(0, index + 1)),
    );
    const parent = depth === -1 ? slugs : slugs.slice(0, depth);
    const options = getCategoryChildren(parent).map((slug) =>
      [...parent, slug].join('/'),
    );
    const hint =
      options.length > 0
        ? `use ${options.join(' | ')}`
        : `"${parent.join('/')}" has no deeper level`;
    throw new Error(
      `[posts] ${file}: category "${value}" must be at least "category/subcategory" from the tree (${hint})`,
    );
  }
  return slugs;
}

/** Thumbnails are a file under /public ("/...") or in the media bucket ("media:..."), returned as a usable URL. */
function parseThumbnail(value: unknown, file: string) {
  if (value === undefined) return undefined;
  if (
    typeof value !== 'string' ||
    !(value.startsWith('/') || isMediaRef(value))
  ) {
    throw new Error(
      `[posts] ${file}: "thumbnail" must be a path under /public or a media file, e.g. /images/posts/foo.webp or media:2026/12/foo.webp`,
    );
  }
  return resolveMedia(value);
}

function estimateReadingMinutes(content: string, lang: Locale) {
  const minutes =
    lang === 'en'
      ? content.split(/\s+/).filter(Boolean).length / WORDS_PER_MINUTE
      : content.replace(/\s+/g, '').length / CHARS_PER_MINUTE;
  return Math.max(1, Math.round(minutes));
}

/** Lists every `.mdx` path (originals and translations) relative to POSTS_DIR. */
function listPostFiles(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR, { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith(POST_EXT))
    .map((file) => file.split(path.sep).join('/'));
}

const ORIGINAL_FILE = /^(\d{4})\/(\d{2})\/([a-z0-9-]+)\.mdx$/;
const TRANSLATION_FILE = /^(\d{4})\/(\d{2})\/([a-z0-9-]+)\.([a-z]{2})\.mdx$/;

function readSource(
  relativePath: string,
  [year, month, slug]: string[],
): PostSource {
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
    content,
  };
}

function readTranslation(relativePath: string): PostTranslation {
  const raw = fs.readFileSync(path.join(POSTS_DIR, relativePath), 'utf8');
  const { data, content } = matter(raw);
  // Date, category, tags and series are shared with the original; set them there
  const extra = Object.keys(data).find((key) => !TRANSLATION_KEYS.has(key));
  if (extra !== undefined) {
    throw new Error(
      `[posts] ${relativePath}: "${extra}" belongs in the original post; a translation only sets ${[...TRANSLATION_KEYS].join(', ')}`,
    );
  }
  return {
    title: requireString(data, 'title', relativePath),
    description: requireString(data, 'description', relativePath),
    content,
    draft: data.draft === true,
  };
}

const isPublished = (item: { draft?: boolean }) =>
  !item.draft || process.env.NODE_ENV !== 'production';

/** Reads every post file once: originals, plus translations keyed by post URL and locale. */
const loadSources = cache(() => {
  const originals: PostSource[] = [];
  const translations = new Map<string, Map<Locale, PostTranslation>>();

  for (const file of listPostFiles()) {
    const original = ORIGINAL_FILE.exec(file);
    if (original) {
      originals.push(readSource(file, original.slice(1)));
      continue;
    }
    const translation = TRANSLATION_FILE.exec(file);
    if (translation) {
      const [, year, month, slug, locale] = translation;
      if (!isLocale(locale) || locale === ORIGINAL_LOCALE) {
        throw new Error(
          `[posts] ${file}: "${locale}" is not a translation locale (use ${routing.locales.filter((l) => l !== ORIGINAL_LOCALE).join(' | ')})`,
        );
      }
      const url = PATH.post(year, month, slug);
      const byLocale = translations.get(url) ?? new Map();
      byLocale.set(locale, readTranslation(file));
      translations.set(url, byLocale);
      continue;
    }
    throw new Error(
      `[posts] ${file}: must live at YYYY/MM/<kebab-case-slug>.mdx (translations: <slug>.<locale>.mdx)`,
    );
  }

  // A translation without its original would never be reachable
  const urls = new Set(originals.map((post) => post.url));
  for (const url of translations.keys()) {
    if (!urls.has(url)) {
      throw new Error(`[posts] translation of ${url} has no original post`);
    }
  }

  return { originals, translations };
});

/** Applies a locale to a source: its translation if published, and labels in that locale. */
function toLocalized(
  source: PostSource,
  locale: Locale,
  translations: Map<Locale, PostTranslation> | undefined,
): Post {
  const published = [...(translations ?? [])].filter(([, t]) => isPublished(t));
  const translation =
    locale === ORIGINAL_LOCALE
      ? undefined
      : published.find(([lang]) => lang === locale)?.[1];
  const lang = translation ? locale : ORIGINAL_LOCALE;
  const content = translation?.content ?? source.content;

  return {
    ...source,
    title: translation?.title ?? source.title,
    description: translation?.description ?? source.description,
    content,
    lang,
    languages: [ORIGINAL_LOCALE, ...published.map(([l]) => l)],
    categoryLabels: getCategoryLabels(source.category, locale),
    readingMinutes: estimateReadingMinutes(content, lang),
  };
}

/** All posts seen from a locale, newest first. Drafts are shown only in development. */
export const getAllPosts = cache((locale: Locale): Post[] => {
  const { originals, translations } = loadSources();
  return originals
    .filter(isPublished)
    .map((source) => toLocalized(source, locale, translations.get(source.url)))
    .toSorted(
      (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug),
    );
});

/** Same as getAllPosts without the MDX body, for lists. */
export const getAllPostMeta = cache((locale: Locale): PostMeta[] =>
  getAllPosts(locale).map(({ content: _content, ...meta }) => meta),
);

export const getPost = cache(
  (
    locale: Locale,
    year: string,
    month: string,
    slug: string,
  ): Post | undefined =>
    getAllPosts(locale).find(
      (post) =>
        post.year === year && post.month === month && post.slug === slug,
    ),
);

/** Previous (older) and next (newer) posts around the given one. */
export function getAdjacentPosts(locale: Locale, post: PostMeta) {
  const posts = getAllPostMeta(locale);
  const index = posts.findIndex((item) => item.url === post.url);
  return {
    newer: index > 0 ? posts[index - 1] : undefined,
    older: index >= 0 ? posts[index + 1] : undefined,
  };
}

/** Posts in the same series, oldest first (part 1 → part N). */
export function getSeriesPosts(locale: Locale, series: string): PostMeta[] {
  return getAllPostMeta(locale)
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
  for (const post of getAllPostMeta(ORIGINAL_LOCALE)) {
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
  for (const post of getAllPostMeta(ORIGINAL_LOCALE)) {
    // A tag repeated within one post still counts once
    for (const tag of new Set(post.tags)) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .toSorted((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
});

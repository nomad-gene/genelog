import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { ORIGINAL_LOCALE, routing } from '@/i18n/routing';
import type { Locale } from '@/i18n/routing';
import { PATH } from './paths';
import { SITE_CONFIG } from './site';

/**
 * Absolute origin used for canonical URLs, OG images, sitemap and RSS.
 * Set SITE_URL in the hosting environment (e.g. https://example.com); no trailing slash.
 */
export const SITE_URL = (
  process.env.SITE_URL ?? 'http://localhost:3000'
).replace(/\/+$/, '');

// Open Graph wants language_TERRITORY
const OG_LOCALES: Record<string, string> = {
  ko: 'ko_KR',
  ja: 'ja_JP',
  en: 'en_US',
};

/** `/ko` + `/tags` → `/ko/tags`; the home path becomes just `/ko`. */
export function localizePath(locale: string, path: string) {
  return path === '/' ? `/${locale}` : `/${locale}${path}`;
}

/** Absolute, percent-encoded URL for a site path (Korean slugs included). */
export function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).href;
}

/**
 * hreflang map for one page: each locale it really exists in, plus x-default (the original).
 * Defaults to every locale, which is right for list pages whose UI is translated.
 */
export function getLanguageAlternates(
  path: string,
  languages: readonly Locale[] = routing.locales,
) {
  return {
    ...Object.fromEntries(
      languages.map((locale) => [locale, localizePath(locale, path)]),
    ),
    'x-default': localizePath(ORIGINAL_LOCALE, path),
  };
}

type PageMetadataInput = {
  /** Page title without the site name; omit for the home page */
  title?: string;
  description?: string;
  /** Locale-less path, e.g. `/tags` or `/2026/12/my-post` */
  path: string;
  /** Locales the page's content exists in (posts); omit for pages translated everywhere */
  languages?: readonly Locale[];
  /** Locale-less OG image path; defaults to the site-wide card */
  image?: string;
  article?: { publishedTime: string; tags: string[] };
};

/**
 * Title, description, canonical, hreflang, Open Graph and Twitter card for a page.
 * The locale comes from the route's root param.
 */
export async function getPageMetadata({
  title,
  description,
  path,
  languages = routing.locales,
  image = PATH.ogDefault,
  article,
}: PageMetadataInput): Promise<Metadata> {
  const locale = await getLocale();
  description ??= (await getTranslations('Site'))('description');
  const url = localizePath(locale, path);
  // A locale without its own version (untranslated post) defers to the original
  const canonical = languages.includes(locale)
    ? url
    : localizePath(ORIGINAL_LOCALE, path);
  const fullTitle = title ? `${title} · ${SITE_CONFIG.name}` : SITE_CONFIG.name;
  const images = [{ url: image, width: 1200, height: 630, alt: fullTitle }];

  return {
    title: title ?? { absolute: SITE_CONFIG.name },
    description,
    alternates: {
      canonical,
      languages: getLanguageAlternates(path, languages),
      types: { 'application/rss+xml': PATH.feed },
    },
    openGraph: {
      siteName: SITE_CONFIG.name,
      title: fullTitle,
      description,
      url,
      locale: OG_LOCALES[locale] ?? locale,
      images,
      ...(article
        ? {
            type: 'article',
            publishedTime: article.publishedTime,
            tags: article.tags,
          }
        : { type: 'website' }),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images,
    },
  };
}

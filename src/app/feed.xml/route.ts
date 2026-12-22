import { getTranslations } from 'next-intl/server';
import { ORIGINAL_LOCALE } from '@/i18n/routing';
import { PATH } from '@/lib/paths';
import { getAllPostMeta } from '@/lib/posts';
import { absoluteUrl, localizePath } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site';

// Rendered once at build time
export const dynamic = 'force-static';

const FEED_SIZE = 20;

/** Escapes text for XML element content and attribute values. */
function xml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

/** YYYY-MM-DD → RFC 822 date, as RSS requires. */
function toRfc822(date: string) {
  return new Date(`${date}T00:00:00Z`).toUTCString();
}

/**
 * RSS 2.0 feed of the latest posts
 * Route Handler
 * @returns feed.xml with links to the default-locale pages
 */
export async function GET() {
  // The feed follows the original language; translations are linked from each post page
  const locale = ORIGINAL_LOCALE;
  const posts = getAllPostMeta(locale).slice(0, FEED_SIZE);
  const t = await getTranslations({ locale, namespace: 'Site' });
  const home = absoluteUrl(localizePath(locale, PATH.home));

  const items = posts
    .map((post) => {
      const url = absoluteUrl(localizePath(locale, post.url));
      const categories = [...post.categoryLabels, ...post.tags]
        .map((name) => `      <category>${xml(name)}</category>`)
        .join('\n');
      return `    <item>
      <title>${xml(post.title)}</title>
      <link>${xml(url)}</link>
      <guid isPermaLink="true">${xml(url)}</guid>
      <description>${xml(post.description)}</description>
      <pubDate>${toRfc822(post.date)}</pubDate>
${categories}
    </item>`;
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(SITE_CONFIG.name)}</title>
    <link>${xml(home)}</link>
    <description>${xml(t('description'))}</description>
    <language>${locale}</language>
    <atom:link href="${xml(absoluteUrl(PATH.feed))}" rel="self" type="application/rss+xml" />
${posts[0] ? `    <lastBuildDate>${toRfc822(posts[0].date)}</lastBuildDate>\n` : ''}${items}
  </channel>
</rss>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}

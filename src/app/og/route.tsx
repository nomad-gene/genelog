import { renderOgCard } from '@/lib/og';
import { SITE_CONFIG } from '@/lib/site';

// Rendered once at build time
export const dynamic = 'force-static';

/**
 * Site-wide share card
 * Route Handler
 * @returns 1200×630 PNG with the motto
 */
export function GET() {
  const { motto } = SITE_CONFIG;
  return renderOgCard({
    locale: 'ko',
    eyebrow: 'blog',
    title: `${motto.lead} ${motto.words.join(' ')}`,
    footer: '개발 노트와 일본에서의 일상',
  });
}

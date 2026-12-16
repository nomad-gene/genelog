/**
 * Absolute origin used for canonical URLs, OG images, sitemap and RSS.
 * Set SITE_URL in the hosting environment (e.g. https://example.com); no trailing slash.
 */
export const SITE_URL = (
  process.env.SITE_URL ?? 'http://localhost:3000'
).replace(/\/+$/, '');

export const SITE_CONFIG = {
  name: 'genelog',
  githubUrl: '#',
  copyrightYear: new Date().getFullYear(),
  profileImage: '/images/profile.svg',
  motto: {
    lead: 'Log what you',
    words: ['build.', 'break.', 'learn.'],
    orbit: 'LOG WHAT YOU BUILD · BREAK · LEARN · GENELOG · ',
  },
  description:
    '만들고, 부수고, 배운 것을 남기는 개발 블로그. 개발 노트와 일본에서의 일상.',
  intro:
    '만들고, 부수고, 배운 것을 남기는 개발 블로그. 개발 노트와 일본에서의 일상을 기록합니다.',
} as const;

/** Posts per page on the /pages list. */
export const POSTS_PER_PAGE = 10;

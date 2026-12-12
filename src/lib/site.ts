export const SITE_CONFIG = {
  name: 'genelog',
  githubUrl: '#',
  copyrightYear: new Date().getFullYear(),
  profileImage: '/finn02.jpeg',
  motto: {
    lead: 'Log what you',
    words: ['build.', 'break.', 'learn.'],
    orbit: 'LOG WHAT YOU BUILD · BREAK · LEARN · GENELOG · ',
  },
  intro:
    '만들고, 부수고, 배운 것을 남기는 개발 블로그. 개발 노트와 일본에서의 일상을 기록합니다.',
} as const;

/** Temporary ticker words until tags are collected from posts. */
export const HOME_TICKER_WORDS = [
  'nextjs',
  'react',
  'typescript',
  'tailwind',
  'vercel',
  'cloudflare',
  'mdx',
  'japan',
  'diary',
  'oxlint',
] as const;

/** Posts per page on the /pages list. */
export const POSTS_PER_PAGE = 10;

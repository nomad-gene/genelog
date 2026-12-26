import { resolveMedia } from './media';

/**
 * Content for the /about page.
 * Kept short on purpose: the full self-introduction lives in a separate app.
 */
export const ABOUT = {
  // TODO: replace with the real name and role
  name: 'gene',
  role: 'Frontend Developer · Tokyo',
  profileImage: resolveMedia('media:about/profile.png'),
  // TODO: replace with the real introduction (one entry per locale)
  bio: {
    ko: [
      '웹 프론트엔드를 만드는 개발자입니다. 지금은 일본에서 일하며 지내고 있어요.',
      '이 블로그에는 만들면서 부딪힌 것들과 일본에서의 일상을 기록합니다.',
    ],
    ja: [
      'Webフロントエンドを作っている開発者です。今は日本で働きながら暮らしています。',
      'このブログには、作りながらぶつかったことや日本での日常を記録しています。',
    ],
    en: [
      "I'm a developer building for the web front end, currently living and working in Japan.",
      'This blog is where I log what I run into while building things, plus everyday life in Japan.',
    ],
  },
  // TODO: adjust to the actual stack
  stack: [
    { group: 'Language', items: ['TypeScript', 'JavaScript'] },
    { group: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS'] },
    { group: 'Cloud', items: ['Vercel', 'AWS'] },
    { group: 'Tooling', items: ['pnpm', 'oxlint', 'Linear'] },
  ],
  // Separate self-introduction app; null until it is deployed
  profileAppUrl: null as string | null,
} as const;

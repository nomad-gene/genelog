import { resolveMedia } from './media';

/**
 * Content for the /about page.
 * Kept short on purpose: the full self-introduction lives in a separate app.
 */
export const ABOUT = {
  // TODO: replace with the real name
  name: 'gene',
  // No company name or career timeline here; those belong in the profile app
  role: 'System Engineer · Osaka',
  profileImage: resolveMedia('media:about/profile.png'),
  // One entry per locale
  bio: {
    ko: [
      '오사카에서 시스템 엔지니어로 일하고 있는 개발자입니다.',
      '이 블로그에는 만들면서 부딪힌 것들과 일본에서의 일상을 기록합니다.',
    ],
    ja: [
      '大阪でシステムエンジニアとして働いている開発者です。',
      'このブログには、作りながらぶつかったことや日本での日常を記録しています。',
    ],
    en: [
      "I'm a developer working as a systems engineer in Osaka.",
      'This blog is where I log what I run into while building things, plus everyday life in Japan.',
    ],
  },
  // Skills only; tools like pnpm or oxlint are left out
  stack: [
    { group: 'Language', items: ['TypeScript', 'JavaScript', 'C#'] },
    { group: 'Frontend', items: ['React', 'Next.js', 'Vue', 'Tailwind CSS'] },
    { group: 'Cloud', items: ['AWS', 'Azure', 'Cloudflare', 'Vercel'] },
  ],
  // Separate self-introduction app; null until it is deployed
  profileAppUrl: null as string | null,
} as const;

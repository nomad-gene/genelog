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
      '홈에 있는 건 핀이고, 이쪽이 접니다.',
      '글이 뜸해질 때마다 에디터 탓을 하다가 이번엔 아예 블로그를 직접 만들었어요.',
      '주로 개발하다 막힌 얘기를 씁니다. 가끔은 겨울에 빨래가 영 안 마른다는 얘기도 쓰고요.',
    ],
    ja: [
      'トップページにいるのがフィンで、こっちが私です。',
      '更新が途絶えるたびにエディタのせいにしてたので、今回はブログごと自分で作ってみました。',
      'たいていは開発中に詰まった話を書いてます。たまに、冬場は洗濯物がちっとも乾かないなんて話も。',
    ],
    en: [
      "That's Finn on the homepage. This is me.",
      'Every time I stopped writing, I blamed the editor. So this time I built the blog myself.',
      'Most of my posts are about things I get stuck on while coding. One is about trying to dry towels in winter.',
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

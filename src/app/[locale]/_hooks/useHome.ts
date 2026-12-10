import { getAllPostMeta } from '@/lib/posts';
import { HOME_TICKER_WORDS, SITE_CONFIG } from '@/lib/site';

const HOME_RECENT_COUNT = 5;

/**
 * Home data
 * Server Hook
 * @returns Data for the home sections
 */
export function useHome() {
  const { motto, intro, profileImage, name } = SITE_CONFIG;

  // The first word is repeated at the end so the vertical cycle loops seamlessly.
  const mottoWords = [...motto.words, motto.words[0]];

  // Rendered twice so the marquee can translate -50% and wrap without a gap.
  const tickerWords = [...HOME_TICKER_WORDS, ...HOME_TICKER_WORDS].map(
    (word) => `#${word}`,
  );

  const recentPosts = getAllPostMeta().slice(0, HOME_RECENT_COUNT);

  return {
    mottoLead: motto.lead,
    mottoWords,
    orbitText: motto.orbit,
    intro,
    profileImage,
    profileAlt: `${name} profile`,
    tickerWords,
    recentPosts,
  };
}

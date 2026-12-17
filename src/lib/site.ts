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
} as const;

/** Posts per page on the /pages list. */
export const POSTS_PER_PAGE = 10;

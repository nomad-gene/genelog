export const SITE_CONFIG = {
  name: 'genelog',
  githubUrl: 'https://github.com/nomad-gene',
  copyrightYear: new Date().getFullYear(),
  profileImage: '/finn02.jpeg',
  motto: {
    lead: 'Log what you',
    words: ['build.', 'break.', 'learn.'],
    orbit: 'LOG WHAT YOU BUILD · BREAK · LEARN · GENELOG · ',
  },
} as const;

/** Posts per page on the /pages list. */
export const POSTS_PER_PAGE = 10;

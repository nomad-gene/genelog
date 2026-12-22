import type { CategoryPath } from './categories';

export const PATH = {
  home: '/',
  pages: '/pages',
  page: (id: number) => `/pages/${id}`,
  post: (year: string, month: string, slug: string) =>
    `/${year}/${month}/${slug}`,
  series: '/series',
  seriesDetail: (slug: string) => `/series/${slug}`,
  archive: '/archive',
  about: '/about',
  tags: '/tags',
  tag: (tag: string) => `/tags/${tag}`,
  feed: '/feed.xml',
  ogDefault: '/og',
  ogPost: (locale: string, year: string, month: string, slug: string) =>
    `/og/${locale}/${year}/${month}/${slug}`,
  searchIndex: (locale: string) => `/search-index/${locale}`,
  /** e.g. `/category/dev/language/typescript` */
  category: (path: CategoryPath) => `/category/${path.join('/')}`,
} as const;

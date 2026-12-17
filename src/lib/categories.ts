import type { Locale } from '@/i18n/routing';

type Label = Record<Locale, string>;

/**
 * Fixed two-level category tree.
 * Keys are URL slugs (/category/dev/framework); values are display labels per locale.
 */
export const CATEGORY_MAP = {
  dev: {
    label: { ko: '개발', ja: '開発', en: 'Development' },
    subcategories: {
      language: { ko: '언어', ja: '言語', en: 'Languages' },
      framework: { ko: '프레임워크', ja: 'フレームワーク', en: 'Frameworks' },
      cloud: { ko: '클라우드', ja: 'クラウド', en: 'Cloud' },
      tooling: { ko: '툴링', ja: 'ツール', en: 'Tooling' },
    },
  },
  life: {
    label: { ko: '일상', ja: '日常', en: 'Life' },
    subcategories: {
      japan: { ko: '일본 생활', ja: '日本生活', en: 'Life in Japan' },
      reading: { ko: '독서', ja: '読書', en: 'Reading' },
      movie: { ko: '영화', ja: '映画', en: 'Movies' },
      drama: { ko: '드라마', ja: 'ドラマ', en: 'Dramas' },
    },
  },
} as const satisfies Record<
  string,
  { label: Label; subcategories: Record<string, Label> }
>;

export type Category = keyof typeof CATEGORY_MAP;
export type Subcategory<C extends Category = Category> = C extends Category
  ? keyof (typeof CATEGORY_MAP)[C]['subcategories']
  : never;

export const CATEGORIES = Object.keys(CATEGORY_MAP) as Category[];

export function isCategory(value: string): value is Category {
  return Object.hasOwn(CATEGORY_MAP, value);
}

export function isSubcategoryOf<C extends Category>(
  category: C,
  subcategory: string,
): subcategory is Subcategory<C> {
  return Object.hasOwn(CATEGORY_MAP[category].subcategories, subcategory);
}

/** Subcategory slugs of a category, in display order. */
export function getSubcategories<C extends Category>(category: C) {
  return Object.keys(CATEGORY_MAP[category].subcategories) as Subcategory<C>[];
}

export function getCategoryLabel(category: Category, locale: Locale) {
  return CATEGORY_MAP[category].label[locale];
}

export function getSubcategoryLabel<C extends Category>(
  category: C,
  subcategory: Subcategory<C>,
  locale: Locale,
): string {
  const subcategories: Record<string, Label> =
    CATEGORY_MAP[category].subcategories;
  return subcategories[subcategory][locale];
}

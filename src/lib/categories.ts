/**
 * Fixed two-level category tree.
 * Keys are URL slugs (/category/dev/framework); values are display labels.
 */
export const CATEGORY_MAP = {
  dev: {
    label: '개발',
    subcategories: {
      language: '언어',
      framework: '프레임워크',
      cloud: '클라우드',
      tooling: '툴링',
    },
  },
  life: {
    label: '일상',
    subcategories: {
      japan: '일본 생활',
      reading: '독서',
      movie: '영화',
      drama: '드라마',
    },
  },
} as const;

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

export function getCategoryLabel(category: Category) {
  return CATEGORY_MAP[category].label;
}

export function getSubcategoryLabel<C extends Category>(
  category: C,
  subcategory: Subcategory<C>,
): string {
  const subcategories: Record<string, string> =
    CATEGORY_MAP[category].subcategories;
  return subcategories[subcategory];
}

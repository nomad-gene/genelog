import type { Locale } from '@/i18n/routing';

type Label = Record<Locale, string>;

type CategoryNode = {
  label: Label;
  children?: Record<string, CategoryNode>;
};

/** A category's slugs from the top, e.g. ['dev', 'language', 'typescript']. */
export type CategoryPath = readonly string[];

/** Same text in every locale (product names such as TypeScript). */
const same = (text: string): Label => ({ ko: text, ja: text, en: text });

/**
 * Fixed category tree, up to three levels (category / subcategory / topic).
 * Keys are URL slugs (/category/dev/language/typescript); labels are per locale.
 * Topics group posts by subject; product names that come and go belong in tags.
 */
const CATEGORY_TREE: Record<string, CategoryNode> = {
  dev: {
    label: { ko: '개발', ja: '開発', en: 'Development' },
    children: {
      language: {
        label: { ko: '언어', ja: '言語', en: 'Languages' },
        children: {
          typescript: { label: same('TypeScript') },
          javascript: { label: same('JavaScript') },
        },
      },
      framework: {
        label: { ko: '프레임워크', ja: 'フレームワーク', en: 'Frameworks' },
        children: {
          nextjs: { label: same('Next.js') },
          react: { label: same('React') },
        },
      },
      cloud: {
        label: { ko: '클라우드', ja: 'クラウド', en: 'Cloud' },
        children: {
          aws: { label: same('AWS') },
          vercel: { label: same('Vercel') },
        },
      },
      cert: {
        label: { ko: '자격증', ja: '資格', en: 'Certifications' },
        children: {
          'saa-c03': { label: same('SAA-C03') },
        },
      },
      tooling: {
        label: { ko: '툴링', ja: 'ツール', en: 'Tooling' },
        children: {
          lint: {
            label: {
              ko: '린트·포맷',
              ja: 'リント・フォーマット',
              en: 'Lint & format',
            },
          },
          build: { label: { ko: '빌드', ja: 'ビルド', en: 'Build' } },
          ci: { label: same('CI/CD') },
          editor: { label: { ko: '에디터', ja: 'エディタ', en: 'Editor' } },
        },
      },
    },
  },
  life: {
    label: { ko: '일상', ja: '日常', en: 'Life' },
    children: {
      japan: {
        label: { ko: '일본 생활', ja: '日本生活', en: 'Life in Japan' },
      },
      reading: { label: { ko: '독서', ja: '読書', en: 'Reading' } },
      movie: { label: { ko: '영화', ja: '映画', en: 'Movies' } },
      drama: { label: { ko: '드라마', ja: 'ドラマ', en: 'Dramas' } },
    },
  },
};

/** A post must sit at least this deep (category + subcategory). */
export const MIN_POST_DEPTH = 2;

/** Top-level category slugs, in display order. */
export const CATEGORIES = Object.keys(CATEGORY_TREE);

function findNode(path: CategoryPath): CategoryNode | undefined {
  let children: Record<string, CategoryNode> | undefined = CATEGORY_TREE;
  let node: CategoryNode | undefined;
  for (const slug of path) {
    node =
      children && Object.hasOwn(children, slug) ? children[slug] : undefined;
    if (!node) return undefined;
    children = node.children;
  }
  return node;
}

/** True when every slug of the path exists in the tree (and the path is not empty). */
export function isCategoryPath(path: CategoryPath) {
  return path.length > 0 && findNode(path) !== undefined;
}

/** Child slugs of a category, in display order (top-level ones for an empty path). */
export function getCategoryChildren(path: CategoryPath): string[] {
  const children = path.length === 0 ? CATEGORY_TREE : findNode(path)?.children;
  return Object.keys(children ?? {});
}

/** Labels of every level of the path in a locale, e.g. ['개발', '언어', 'TypeScript']. */
export function getCategoryLabels(path: CategoryPath, locale: Locale) {
  return path.map((_, depth) => {
    const node = findNode(path.slice(0, depth + 1));
    if (!node)
      throw new Error(`[categories] unknown category "${path.join('/')}"`);
    return node.label[locale];
  });
}

/** Every category path in the tree (all depths), parents before children. */
export function getAllCategoryPaths(): string[][] {
  const paths: string[][] = [];
  const walk = (prefix: string[]) => {
    for (const slug of getCategoryChildren(prefix)) {
      const path = [...prefix, slug];
      paths.push(path);
      walk(path);
    }
  };
  walk([]);
  return paths;
}

/** True when `path` is `ancestor` itself or lies under it. */
export function isInCategory(path: CategoryPath, ancestor: CategoryPath) {
  return ancestor.every((slug, index) => path[index] === slug);
}

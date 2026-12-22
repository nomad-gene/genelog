import { routing } from '@/i18n/routing';
import type { Locale } from '@/i18n/routing';
import rawTree from '../../content/categories.json';

type Label = Record<Locale, string>;

type CategoryNode = {
  label: Label;
  children?: Record<string, CategoryNode>;
};

/** A category's slugs from the top, e.g. ['dev', 'language', 'typescript']. */
export type CategoryPath = readonly string[];

/** Deepest level a category may have (category / subcategory / topic). */
const MAX_DEPTH = 3;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/** A plain string is the same label in every locale (product names such as TypeScript). */
function parseLabel(value: unknown, where: string): Label {
  if (typeof value === 'string' && value.trim() !== '') {
    return { ko: value, ja: value, en: value };
  }
  const missing = routing.locales.filter(
    (locale) =>
      !isRecord(value) ||
      typeof value[locale] !== 'string' ||
      value[locale].trim() === '',
  );
  if (!isRecord(value) || missing.length > 0) {
    throw new Error(
      `[categories] ${where}: "label" needs a text or { ${routing.locales.join(', ')} } (missing ${missing.join(', ')})`,
    );
  }
  return value as Label;
}

/** Checks content/categories.json and turns it into the typed tree. */
function parseTree(
  value: unknown,
  prefix: string[] = [],
): Record<string, CategoryNode> {
  const where = prefix.join('/') || 'top level';
  if (!isRecord(value)) {
    throw new Error(`[categories] ${where}: expected an object of categories`);
  }
  return Object.fromEntries(
    Object.entries(value).map(([slug, node]) => {
      const path = [...prefix, slug];
      const at = path.join('/');
      if (!SLUG.test(slug)) {
        throw new Error(
          `[categories] "${at}": slugs are lowercase letters, digits and "-" (they become URLs)`,
        );
      }
      if (!isRecord(node)) {
        throw new Error(`[categories] "${at}": expected { label, children? }`);
      }
      if (node.children !== undefined && path.length >= MAX_DEPTH) {
        throw new Error(
          `[categories] "${at}": categories go at most ${MAX_DEPTH} levels deep`,
        );
      }
      return [
        slug,
        {
          label: parseLabel(node.label, `"${at}"`),
          children:
            node.children === undefined
              ? undefined
              : parseTree(node.children, path),
        },
      ];
    }),
  );
}

/**
 * Fixed category tree from content/categories.json, up to three levels (category / subcategory / topic).
 * Keys are URL slugs (/category/dev/language/typescript); labels are per locale.
 * Topics group posts by subject; product names that come and go belong in tags.
 */
const CATEGORY_TREE = parseTree(rawTree);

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

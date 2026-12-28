import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { useCategoryTree } from '@/hooks/useCategoryTree';
import { Link } from '@/i18n/navigation';
import type { CategoryPath } from '@/lib/categories';
import { PATH } from '@/lib/paths';
import { CategorySidebarToggle } from './CategorySidebarToggle';
import { CategoryTree } from './CategoryTree';

type CategorySidebarProps = {
  /** Category page being viewed, highlighted and unfolded in the tree */
  active?: CategoryPath;
  /** Width where the sidebar column appears: lg for list pages, xl where a TOC column also needs room */
  from?: 'lg' | 'xl';
  /** Collapsible block above the content below that width; off where it would push the content down */
  mobileBlock?: boolean;
  children: ReactNode;
};

const LAYOUT = {
  lg: {
    row: 'flex flex-col gap-8 lg:flex-row lg:gap-10',
    block: 'lg:hidden',
    aside: 'hidden lg:block',
  },
  xl: {
    row: 'flex flex-col gap-8 xl:flex-row xl:gap-10',
    block: 'xl:hidden',
    aside: 'hidden xl:block',
  },
} as const;

type CategorySidebarBodyProps = {
  active?: CategoryPath;
};

/**
 * Sidebar contents
 * Server Component
 * @returns "all" link, the category tree and the most used tags
 */
function CategorySidebarBody({ active }: CategorySidebarBodyProps) {
  const t = useTranslations('Sidebar');
  const { total, allHref, nodes, tags } = useCategoryTree(active);

  return (
    <nav
      aria-label={t('categories')}
      className="font-mono text-[13px] leading-[1.9]"
    >
      <Link
        href={allHref}
        className="ml-6 flex items-center justify-between rounded px-1 text-foreground transition-colors hover:text-accent"
      >
        all
        <span className="text-xs text-muted">{total}</span>
      </Link>
      <div className="mt-1">
        <CategoryTree nodes={nodes} />
      </div>
      {tags.length > 0 ? (
        <>
          <Link
            href={PATH.tags}
            className="mt-7 mb-2 block text-xs text-muted hover:text-accent"
          >
            ~/tags →
          </Link>
          <ul className="flex flex-wrap gap-1.5 text-xs leading-normal">
            {tags.map(({ tag, href }) => (
              <li key={tag}>
                <Link
                  href={href}
                  className="block rounded bg-soft px-2 py-0.5 text-muted transition-colors hover:bg-accent/10 hover:text-accent"
                >
                  #{tag}
                </Link>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </nav>
  );
}

/**
 * Page body with the category sidebar
 * Server Component
 * @returns Foldable sidebar on the left from the given width (or a collapsible block on top below it), then the page content
 */
export function CategorySidebar({
  active,
  from = 'lg',
  mobileBlock = true,
  children,
}: CategorySidebarProps) {
  const layout = LAYOUT[from];
  const t = useTranslations('Sidebar');

  return (
    <div className={layout.row}>
      {mobileBlock ? (
        <details
          className={`group rounded-xl border border-line bg-card/60 px-4 py-3 ${layout.block}`}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between font-mono text-xs text-muted [&::-webkit-details-marker]:hidden">
            ~/categories
            <span
              aria-hidden="true"
              className="transition-transform group-open:rotate-90"
            >
              ›
            </span>
          </summary>
          <div className="mt-3">
            <CategorySidebarBody active={active} />
          </div>
        </details>
      ) : null}

      {from === 'xl' ? (
        <aside className="hidden shrink-0 xl:block">
          <details className="group sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain open:w-56 open:pr-4">
            <summary
              aria-label={t('categories')}
              title={t('categories')}
              className="flex min-h-8 list-none items-center justify-between gap-2 font-mono text-xs text-muted [&::-webkit-details-marker]:hidden"
            >
              <span className="hidden group-open:block">~/categories</span>
              <span
                aria-hidden="true"
                className="grid size-8 place-items-center rounded-lg bg-soft text-base group-open:rotate-180"
              >
                ›
              </span>
            </summary>
            <div className="mt-3">
              <CategorySidebarBody active={active} />
            </div>
          </details>
        </aside>
      ) : (
        <aside
          className={`${layout.aside} w-60 shrink-0 border-r border-line pr-6 transition-[width,padding] duration-300 sidebar-closed:w-7 sidebar-closed:border-r-0 sidebar-closed:pr-0`}
        >
          <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-x-hidden overflow-y-auto overscroll-contain pb-6">
            <div className="mb-3 flex items-center justify-between gap-2">
              <p className="font-mono text-xs text-muted sidebar-closed:hidden">
                ~/categories
              </p>
              <CategorySidebarToggle />
            </div>
            <div className="sidebar-closed:hidden">
              <CategorySidebarBody active={active} />
            </div>
          </div>
        </aside>
      )}

      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

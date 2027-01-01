'use client';

import type { ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import { PATH } from '@/lib/paths';
import { useHomeLatestFilter } from '../_hooks/useHomeLatestFilter';

type HomeLatestFilterProps = {
  rows: { url: string; category: string; label: string; content: ReactNode }[];
};

/**
 * Home latest posts with a category filter
 * Client Component
 * @returns Heading with category tabs, the filtered rows and a link to all posts
 */
export function HomeLatestFilter({ rows }: HomeLatestFilterProps) {
  const { filters, showFilters, selected, select, visibleRows } =
    useHomeLatestFilter(rows);

  return (
    <>
      <div className="flex items-center justify-between gap-3 border-b border-line">
        <h2 className="text-[16px] font-semibold">Latest</h2>
        {showFilters && (
          <div className="flex overflow-x-auto">
            {filters.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                aria-pressed={key === selected}
                onClick={() => select(key)}
                className="shrink-0 border-b-2 border-transparent px-3 py-3 text-[14px] text-muted transition-colors hover:text-foreground aria-pressed:border-accent aria-pressed:font-semibold aria-pressed:text-accent"
              >
                {label}
              </button>
            ))}
          </div>
        )}
        <Link
          href={PATH.pages}
          className="hidden py-3 font-mono text-xs text-muted hover:text-accent lg:block"
        >
          ls posts/ →
        </Link>
      </div>
      <div aria-live="polite">
        {visibleRows.map((row) => (
          <div key={row.url}>{row.content}</div>
        ))}
      </div>
      <Link
        href={PATH.pages}
        className="mt-3 block py-3 text-right font-mono text-xs text-muted hover:text-accent lg:hidden"
      >
        ls posts/ →
      </Link>
    </>
  );
}

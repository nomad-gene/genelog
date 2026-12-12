'use client';

import type { TocItem } from '@/lib/mdx';
import { usePostToc } from '../_hooks/usePostToc';

type PostTocLinksProps = {
  items: TocItem[];
};

/**
 * TOC link list
 * Client Component
 * @returns Heading links with the current section highlighted
 */
export function PostTocLinks({ items }: PostTocLinksProps) {
  const activeId = usePostToc(items.map((item) => item.id));

  return (
    <ol className="space-y-1 border-l border-line text-[13.5px]">
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={active ? 'location' : undefined}
              className={`-ml-px block border-l-2 py-1 leading-snug transition-colors ${
                item.depth === 3 ? 'pl-6' : 'pl-3.5'
              } ${
                active
                  ? 'border-accent font-medium text-accent'
                  : 'border-transparent text-muted hover:text-foreground'
              }`}
            >
              {item.text}
            </a>
          </li>
        );
      })}
    </ol>
  );
}

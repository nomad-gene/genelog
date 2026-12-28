import type { TocItem } from '@/lib/mdx';

type PostTocLinksProps = {
  items: TocItem[];
  activeId: string;
  onNavigate?: () => void;
};

/**
 * TOC link list
 * Client Component
 * @returns Heading links with the current section highlighted
 */
export function PostTocLinks({
  items,
  activeId,
  onNavigate,
}: PostTocLinksProps) {
  return (
    <ol className="space-y-1 border-l border-line text-[13.5px]">
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <li key={item.id}>
            <a
              onClick={onNavigate}
              href={`#${item.id}`}
              aria-current={active ? 'location' : undefined}
              className={`-ml-px block border-l-2 py-3 leading-snug transition-colors lg:py-1 ${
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

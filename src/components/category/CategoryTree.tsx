'use client';

import { useTranslations } from 'next-intl';
import { useId } from 'react';
import type { CategoryTreeNode } from '@/hooks/useCategoryTree';
import { useDisclosure } from '@/hooks/useDisclosure';
import { Link } from '@/i18n/navigation';

type CategoryTreeProps = {
  nodes: CategoryTreeNode[];
};

type CategoryTreeItemProps = {
  node: CategoryTreeNode;
  /** For each ancestor below the top level: whether more siblings follow it (draws "│") */
  guides: boolean[];
  last: boolean;
  depth: number;
};

/** "│  ├─ " style prefix that draws the tree lines in monospace. */
function treePrefix(guides: boolean[], last: boolean) {
  return `${guides.map((more) => (more ? '│  ' : '   ')).join('')}${last ? '└─ ' : '├─ '}`;
}

/**
 * One category row with its children
 * Client Component
 * @returns Row link (with a fold button when it has children) and its nested rows
 */
function CategoryTreeItem({
  node,
  guides,
  last,
  depth,
}: CategoryTreeItemProps) {
  const t = useTranslations('Sidebar');
  const { open, toggle } = useDisclosure(node.open);
  const childrenId = useId();
  const hasChildren = node.children.length > 0;
  const name = hasChildren ? `${node.slug}/` : node.slug;

  return (
    <li>
      <div className="flex items-center gap-1">
        {depth === 0 ? (
          hasChildren ? (
            <button
              type="button"
              onClick={toggle}
              aria-expanded={open}
              aria-controls={childrenId}
              aria-label={t('toggleBranch', { name: node.label })}
              className="flex size-5 shrink-0 items-center justify-center rounded text-muted transition-colors hover:bg-soft hover:text-foreground"
            >
              <span aria-hidden="true">{open ? '▾' : '▸'}</span>
            </button>
          ) : (
            <span aria-hidden="true" className="size-5 shrink-0" />
          )
        ) : null}
        <Link
          href={node.href}
          title={node.label}
          aria-current={node.active ? 'page' : undefined}
          className={`flex min-w-0 flex-1 items-center justify-between gap-2 rounded px-1 transition-colors ${
            node.active
              ? 'bg-accent/10 font-medium text-accent'
              : depth === 0
                ? 'font-medium text-foreground hover:text-accent'
                : 'text-foreground/80 hover:text-accent'
          }`}
        >
          <span className="truncate whitespace-pre">
            {depth > 0 ? (
              <span aria-hidden="true" className="text-muted/50">
                {treePrefix(guides, last)}
              </span>
            ) : null}
            {name}
          </span>
          <span className="shrink-0 text-xs text-muted">{node.count}</span>
        </Link>
        {depth > 0 && hasChildren ? (
          <button
            type="button"
            onClick={toggle}
            aria-expanded={open}
            aria-controls={childrenId}
            aria-label={t('toggleBranch', { name: node.label })}
            className="flex size-5 shrink-0 items-center justify-center rounded text-muted transition-colors hover:bg-soft hover:text-foreground"
          >
            <span aria-hidden="true">{open ? '▾' : '▸'}</span>
          </button>
        ) : null}
      </div>
      {hasChildren ? (
        <ul
          id={childrenId}
          hidden={!open}
          className={depth === 0 ? 'ml-6' : ''}
        >
          {node.children.map((child, index) => (
            <CategoryTreeItem
              key={child.slug}
              node={child}
              guides={depth === 0 ? [] : [...guides, !last]}
              last={index === node.children.length - 1}
              depth={depth + 1}
            />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

/**
 * Category tree
 * Client Component
 * @returns Nested category list with fold buttons and tree lines
 */
export function CategoryTree({ nodes }: CategoryTreeProps) {
  return (
    <ul className="space-y-1">
      {nodes.map((node, index) => (
        <CategoryTreeItem
          key={node.slug}
          node={node}
          guides={[]}
          last={index === nodes.length - 1}
          depth={0}
        />
      ))}
    </ul>
  );
}

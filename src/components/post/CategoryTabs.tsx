import { useCategoryTabs } from '@/hooks/useCategoryTabs';
import { Link } from '@/i18n/navigation';
import type { Category } from '@/lib/categories';

type CategoryTabsProps = {
  /** Highlighted category; omit for "All" */
  active?: Category;
};

/**
 * Top-level category tabs
 * Server Component
 * @returns All / 개발 / 일상 tabs with post counts
 */
export function CategoryTabs({ active }: CategoryTabsProps) {
  const tabs = useCategoryTabs(active);

  return (
    <nav
      aria-label="Categories"
      className="-mx-6 [scrollbar-width:none] overflow-x-auto px-6"
    >
      <ul className="flex w-max gap-6 border-b border-line">
        {tabs.map((tab) => (
          <li key={tab.key}>
            <Link
              href={tab.href}
              aria-current={tab.active ? 'page' : undefined}
              className={`-mb-px flex items-baseline gap-1.5 border-b-2 pt-1 pb-3 text-[15px] transition-colors ${
                tab.active
                  ? 'border-accent font-semibold text-foreground'
                  : 'border-transparent text-muted hover:text-foreground'
              }`}
            >
              {tab.label}
              <span className="font-mono text-xs text-muted">{tab.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

import { useTranslations } from 'next-intl';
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
 * @returns All / dev / life tabs with post counts and a link to all tags
 */
export function CategoryTabs({ active }: CategoryTabsProps) {
  const t = useTranslations('Tags');
  const { tabs, tagsHref } = useCategoryTabs(active);

  return (
    <nav
      aria-label="Categories"
      className="-mx-6 [scrollbar-width:none] overflow-x-auto px-6"
    >
      <div className="flex w-max min-w-full items-end gap-8 border-b border-line">
        <ul className="flex gap-6">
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
                <span className="font-mono text-xs text-muted">
                  {tab.count}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href={tagsHref}
          className="ml-auto pt-1 pb-3 font-mono text-[13px] text-muted transition-colors hover:text-accent"
        >
          {t('link')}
        </Link>
      </div>
    </nav>
  );
}

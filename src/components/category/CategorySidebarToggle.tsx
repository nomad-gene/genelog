'use client';

import { useTranslations } from 'next-intl';
import { useTweaks } from '@/hooks/useTweaks';

/**
 * Sidebar fold button
 * Client Component
 * @returns Button that collapses or expands the desktop category sidebar (remembered in a cookie)
 */
export function CategorySidebarToggle() {
  const t = useTranslations('Sidebar');
  const { sidebar, setSidebar } = useTweaks();
  // null until hydrated; the head script has already applied the saved state to the layout
  const closed = sidebar === 'closed';

  return (
    <button
      type="button"
      onClick={() => setSidebar(closed ? 'open' : 'closed')}
      aria-expanded={!closed}
      aria-label={closed ? t('expand') : t('collapse')}
      className="flex size-7 shrink-0 items-center justify-center rounded-md bg-soft text-muted transition-colors hover:text-foreground"
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="transition-transform sidebar-closed:rotate-180"
      >
        <path d="m15 18-6-6 6-6" />
      </svg>
    </button>
  );
}

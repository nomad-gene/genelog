'use client';

import { useLocale } from 'next-intl';
import { useRef } from 'react';
import { usePathname } from '@/i18n/navigation';
import { PATH } from '@/lib/paths';

const NAV_LINKS = [
  { href: PATH.pages, label: 'Posts' },
  { href: PATH.series, label: 'Series' },
  { href: PATH.archive, label: 'Archive' },
  { href: PATH.about, label: 'About' },
];

/**
 * Main navigation and its mobile menu sheet
 * Client Hook
 * @returns Nav links with their active state, the current path/locale and menu controls
 */
export function useMainNav() {
  const pathname = usePathname();
  const locale = useLocale();
  const menuRef = useRef<HTMLDialogElement>(null);

  const links = NAV_LINKS.map((item) => ({
    ...item,
    // A section stays active on its child pages (/series/foo)
    active: pathname === item.href || pathname.startsWith(`${item.href}/`),
  }));

  return {
    links,
    pathname,
    locale,
    menuRef,
    openMenu: () => menuRef.current?.showModal(),
    closeMenu: () => menuRef.current?.close(),
  };
}

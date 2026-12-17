'use client';

import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { PATH } from '@/lib/paths';

/** Korean slugs arrive percent-encoded; show them readable. */
function decodePath(path: string) {
  try {
    return decodeURI(path);
  } catch {
    return path;
  }
}

/**
 * 404 page data
 * Client Hook
 * @returns The missing path and links to recover from it
 */
export function useNotFound() {
  const t = useTranslations('NotFound');
  const pathname = usePathname();

  return {
    path: decodePath(pathname ?? '/'),
    title: t('title'),
    body: t('body'),
    links: [
      { href: PATH.home, label: t('home') },
      { href: PATH.pages, label: t('posts') },
      { href: PATH.archive, label: t('archive') },
    ],
  };
}

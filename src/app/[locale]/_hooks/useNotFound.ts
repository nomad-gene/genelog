'use client';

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
  const pathname = usePathname();

  return {
    path: decodePath(pathname ?? '/'),
    links: [
      { href: PATH.home, label: '홈으로' },
      { href: PATH.pages, label: '전체 글' },
      { href: PATH.archive, label: '아카이브' },
    ],
  };
}

'use client';

import { useLocale } from 'next-intl';
import { usePathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { usePopover } from './usePopover';

/**
 * Language switcher state
 * Client Hook
 * @returns Active locale, locales, pathname and the popover state
 */
export function useLocaleSwitcher() {
  const activeLocale = useLocale();
  const pathname = usePathname();
  const popover = usePopover();

  return { activeLocale, locales: routing.locales, pathname, ...popover };
}

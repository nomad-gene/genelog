'use client';

import { useTheme } from 'next-themes';
import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/**
 * Theme settings
 * Client Hook
 * @returns mounted, theme, setTheme
 */
export function useThemeSettings() {
  const { theme, setTheme } = useTheme();
  // false during SSR/hydration, true on the client
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  return { mounted, theme, setTheme };
}

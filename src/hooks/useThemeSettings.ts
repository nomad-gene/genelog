'use client';

import { useTheme } from 'next-themes';
import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

export function useThemeSettings() {
  const { theme, setTheme } = useTheme();
  // 서버 렌더링/하이드레이션 중에는 false, 클라이언트에서는 true
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  return { mounted, theme, setTheme };
}

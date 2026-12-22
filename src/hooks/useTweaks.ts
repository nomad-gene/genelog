'use client';

import { useSyncExternalStore } from 'react';
import { TWEAKS, TWEAKS_EVENT, TWEAK_COOKIE_MAX_AGE } from '@/lib/tweaks';
import type { TweakName, TweakValue } from '@/lib/tweaks';

function subscribe(onChange: () => void) {
  window.addEventListener(TWEAKS_EVENT, onChange);
  return () => window.removeEventListener(TWEAKS_EVENT, onChange);
}

/** The head script has already written these before hydration. */
function read<N extends TweakName>(name: N): TweakValue<N> {
  const value = document.documentElement.dataset[name];
  const { values, fallback } = TWEAKS[name];
  return (values as readonly string[]).includes(value ?? '')
    ? (value as TweakValue<N>)
    : fallback;
}

/** Persists a tweak, applies it to <html> and notifies every subscriber. */
function set<N extends TweakName>(name: N, value: TweakValue<N>) {
  document.cookie = `${TWEAKS[name].cookie}=${value}; path=/; max-age=${TWEAK_COOKIE_MAX_AGE}; samesite=lax`;
  document.documentElement.dataset[name] = value;
  window.dispatchEvent(new Event(TWEAKS_EVENT));
}

/**
 * Film grain, tilt and sidebar settings
 * Client Hook
 * @returns Current values (null during SSR/hydration) and setters that persist to cookies
 */
export function useTweaks() {
  const grain = useSyncExternalStore(
    subscribe,
    () => read('grain'),
    () => null,
  );
  const tilt = useSyncExternalStore(
    subscribe,
    () => read('tilt'),
    () => null,
  );
  const sidebar = useSyncExternalStore(
    subscribe,
    () => read('sidebar'),
    () => null,
  );

  return {
    grain,
    tilt,
    sidebar,
    setGrain: (value: TweakValue<'grain'>) => set('grain', value),
    setTilt: (value: TweakValue<'tilt'>) => set('tilt', value),
    setSidebar: (value: TweakValue<'sidebar'>) => set('sidebar', value),
  };
}

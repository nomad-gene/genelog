'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

// Mouse/trackpad only (no phones), and not for people who asked for less motion
const MOTION_QUERY =
  '(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

export type RingColors = [string, string, string];

function subscribeMotion(onChange: () => void) {
  const query = window.matchMedia(MOTION_QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

let webglSupport: boolean | undefined;

/** Checked once per page; a browser or GPU without WebGL 2 keeps the CSS ring. */
function hasWebGL() {
  if (webglSupport === undefined) {
    try {
      const canvas = document.createElement('canvas');
      // three.js dropped WebGL 1, so a WebGL 1-only browser keeps the CSS ring
      webglSupport = Boolean(canvas.getContext('webgl2'));
    } catch {
      webglSupport = false;
    }
  }
  return webglSupport;
}

// The theme lives in <html class="dark">, set by next-themes
function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });
  return () => observer.disconnect();
}

/** Accent colors as one string, so the snapshot only changes when a color does. */
function readRingColors() {
  const style = getComputedStyle(document.documentElement);
  return ['--accent', '--accent-2', '--accent-3']
    .map((name) => style.getPropertyValue(name).trim())
    .join(' ');
}

/**
 * Whether the hero ring can be 3D, and the state the 3D scene needs
 * Client Hook
 * @returns Container ref, mount/visible/fallback flags, theme colors and the ready setter
 */
export function useHeroRing() {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);

  // false on the server and the first client render, so hydration matches
  const enabled = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(MOTION_QUERY).matches && hasWebGL(),
    () => false,
  );

  // Load three.js only once the hero is on screen; pause it when scrolled away
  useEffect(() => {
    const element = ref.current;
    if (!enabled || !element) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [enabled]);

  const colorKey = useSyncExternalStore(
    subscribeTheme,
    readRingColors,
    () => '',
  );
  // A new array each render; the scene keys its geometry on the contents
  const colors =
    enabled && colorKey ? (colorKey.split(' ') as RingColors) : null;

  return {
    ref,
    // Mounted after the first time it is seen, then kept (paused) to avoid reloading
    mounted: colors !== null && (visible || ready),
    visible,
    // The CSS ring stays until the 3D one has drawn
    showCss: !(enabled && ready),
    colors,
    // Passed to the scene, which calls it on mount/unmount
    setReady,
  };
}

'use client';

import dynamic from 'next/dynamic';
import { useHeroRing } from '../_hooks/useHeroRing';

// three.js (~150 KB gzipped) is fetched only when the 3D ring is actually shown
const HomeHeroScene = dynamic(
  () => import('./HomeHeroScene').then((mod) => mod.HomeHeroScene),
  { ssr: false },
);

/**
 * Hero profile ring: CSS conic ring, upgraded to 3D on capable desktops
 * Client Component
 * @returns The ring layer behind the profile photo
 */
export function HomeHeroRing() {
  const { ref, mounted, visible, showCss, colors, setReady } = useHeroRing();

  return (
    <span ref={ref} aria-hidden="true" className="absolute inset-0">
      <span
        className={`absolute inset-[30px] animate-spin-mid rounded-full bg-[conic-gradient(from_0deg,var(--accent),var(--accent-2),var(--accent-3),var(--accent))] transition-opacity duration-500 ${showCss ? '' : 'opacity-0'}`}
      />
      {mounted && colors ? (
        <HomeHeroScene
          colors={colors}
          visible={visible}
          onReadyChange={setReady}
        />
      ) : null}
    </span>
  );
}

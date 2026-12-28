'use client';

import dynamic from 'next/dynamic';
import { ErrorBoundary } from '@/components/ErrorBoundary';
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
        className={`absolute inset-0 animate-spin-mid rounded-full bg-[conic-gradient(from_0deg,var(--accent),var(--accent-2),var(--accent-3),var(--accent))] transition-opacity duration-500 md:inset-[12.1%] ${showCss ? '' : 'opacity-0'}`}
      />
      {/* A failed chunk load or GPU setup leaves the CSS ring in place */}
      {mounted && colors ? (
        <ErrorBoundary>
          <HomeHeroScene
            colors={colors}
            visible={visible}
            onReadyChange={setReady}
          />
        </ErrorBoundary>
      ) : null}
    </span>
  );
}

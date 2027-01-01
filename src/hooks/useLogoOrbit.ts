'use client';

import { useRef } from 'react';

/**
 * Logo dot orbit on hover or focus
 * Client Hook
 * @returns Ref for the dot and the handler that starts one orbit
 */
export function useLogoOrbit() {
  const dotRef = useRef<SVGCircleElement>(null);

  function orbit() {
    const dot = dotRef.current;
    if (!dot || dot.getAnimations().length > 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Finish the orbit even when the pointer leaves the logo early.
    dot.animate(
      [{ transform: 'rotate(0turn)' }, { transform: 'rotate(1turn)' }],
      { duration: 800, easing: 'ease-in-out' },
    );
  }

  return { dotRef, orbit };
}

'use client';

import { useRef } from 'react';
import type { PointerEvent } from 'react';
import { TILT_DEGREES } from '@/lib/tweaks';
import type { TweakValue } from '@/lib/tweaks';

/** Mouse/pen only, and not for people who asked for less motion. */
function tiltAllowed(event: PointerEvent) {
  return (
    event.pointerType !== 'touch' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Pointer-following 3D tilt for a card
 * Client Hook
 * @returns Ref and pointer handlers for the wrapper element
 */
export function useTilt() {
  const ref = useRef<HTMLDivElement>(null);

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const element = ref.current;
    if (!element || !tiltAllowed(event)) return;
    const level = document.documentElement.dataset.tilt as
      | TweakValue<'tilt'>
      | undefined;
    const max = TILT_DEGREES[level ?? '0'] ?? 0;
    if (max === 0) return;

    // -0.5..0.5 from the card centre; transform is written directly to skip re-renders
    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    element.style.transition = 'transform 80ms linear';
    element.style.transform = `perspective(900px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg)`;
  };

  const onPointerLeave = () => {
    const element = ref.current;
    if (!element) return;
    element.style.transition = 'transform 400ms cubic-bezier(0.2, 0.7, 0.2, 1)';
    element.style.transform = '';
  };

  return { ref, onPointerMove, onPointerLeave };
}

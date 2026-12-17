'use client';

import type { ReactNode } from 'react';
import { useTilt } from '@/hooks/useTilt';

type TiltProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Card wrapper that tilts toward the pointer (strength from the Tweaks panel)
 * Client Component
 * @returns Wrapper div around the card
 */
export function Tilt({ children, className }: TiltProps) {
  const { ref, onPointerMove, onPointerLeave } = useTilt();

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={className}
    >
      {children}
    </div>
  );
}

'use client';

import { type RefObject, useEffect } from 'react';

const BREAKPOINT_QUERY = {
  md: '(min-width: 48rem)',
  lg: '(min-width: 64rem)',
} as const;

/**
 * Bottom sheet that closes once the screen reaches its breakpoint
 * Client Hook
 * @returns Close action for the sheet
 */
export function useBottomSheet(
  dialogRef: RefObject<HTMLDialogElement | null>,
  breakpoint: keyof typeof BREAKPOINT_QUERY,
) {
  useEffect(() => {
    // The sheet is mobile-only; a wider screen shows the desktop version instead
    const query = window.matchMedia(BREAKPOINT_QUERY[breakpoint]);
    const close = () => {
      if (query.matches) dialogRef.current?.close();
    };
    query.addEventListener('change', close);
    return () => query.removeEventListener('change', close);
  }, [breakpoint, dialogRef]);

  return { close: () => dialogRef.current?.close() };
}

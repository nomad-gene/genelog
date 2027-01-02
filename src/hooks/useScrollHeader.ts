'use client';

import { useEffect, useState } from 'react';

// Scroll depth before the header may hide, and the jitter it ignores
const HIDE_AFTER = 160;
const SETTLE_ZONE = 96;
const MIN_DELTA = 12;

/**
 * Header that hides on scroll down
 * Client Hook
 * @returns Whether the header is hidden, whether to show back-to-top, and its action
 */
export function useScrollHeader() {
  const [hidden, setHidden] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const update = () => {
      const y = Math.max(0, window.scrollY);
      setShowTop(y > window.innerHeight * 0.8);
      if (y < SETTLE_ZONE || Math.abs(y - last) > MIN_DELTA) {
        setHidden(y > HIDE_AFTER && y > last);
        last = y;
      }
    };
    const frame = requestAnimationFrame(update);
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update);
    };
  }, []);
  return { hidden, showTop, scrollToTop: () => window.scrollTo({ top: 0 }) };
}

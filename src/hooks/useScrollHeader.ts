'use client';

import { useEffect, useState } from 'react';

export function useScrollHeader() {
  const [hidden, setHidden] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const update = () => {
      const y = Math.max(0, window.scrollY);
      setShowTop(y > window.innerHeight * 0.8);
      if (y < 96 || Math.abs(y - last) > 12) {
        setHidden(y > 160 && y > last);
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
  return { hidden, showTop };
}

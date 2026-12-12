'use client';

import { useEffect, useState } from 'react';

/** A heading counts as "current" once its top passes this line (px from the top). */
const ACTIVE_OFFSET = 120;

/**
 * Active TOC heading tracker
 * Client Hook
 * @returns Id of the heading the reader is currently in
 */
export function usePostToc(ids: string[]) {
  // A string key keeps the effect from re-running on every render
  const key = ids.join('|');
  const [activeId, setActiveId] = useState(ids[0]);

  useEffect(() => {
    const list = key ? key.split('|') : [];
    if (list.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      let current = list[0];
      for (const id of list) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= ACTIVE_OFFSET) {
          current = id;
        }
      }
      setActiveId(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [key]);

  return activeId;
}

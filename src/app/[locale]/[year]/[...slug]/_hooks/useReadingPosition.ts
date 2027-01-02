'use client';

import { useEffect, useState } from 'react';

// Distance from the viewport top where reading counts as started
const offset = 96;

/**
 * Reading position: progress bar, saved position and resume
 * Client Hook
 * @returns Whether the body is being read, the saved position and resume/dismiss actions
 */
export function useReadingPosition() {
  const [reading, setReading] = useState(false);
  // Stored relative to the body, so header and series height don't shift it
  const [saved, setSaved] = useState<number | null>(null);

  useEffect(() => {
    const body = document.querySelector<HTMLElement>('[data-post-body]');
    if (!body) return;
    const header = document.querySelector<HTMLElement>('.site-header');
    const key = 'genelog:reading:' + location.pathname;
    let frame = 0;
    let pending: number | null = null;
    let timer: number | undefined;

    const restore = requestAnimationFrame(() => {
      try {
        const previous = Number(localStorage.getItem(key));
        if (
          !location.hash &&
          window.scrollY < offset &&
          previous > 0 &&
          previous < 1
        ) {
          setSaved(previous);
        }
      } catch {
        /* Private browsing may block storage. */
      }
    });
    const persist = () => {
      window.clearTimeout(timer);
      if (pending === null) return;
      try {
        if (pending === 0) localStorage.removeItem(key);
        else localStorage.setItem(key, String(pending));
      } catch {
        /* Reading still works without storage. */
      }
      pending = null;
    };

    const update = () => {
      frame = 0;
      const { top, bottom, height } = body.getBoundingClientRect();
      const distance = Math.max(1, height - window.innerHeight + offset);
      const progress = Math.min(1, Math.max(0, (offset - top) / distance));
      header?.style.setProperty('--reading-progress', String(progress));
      setReading(top < offset && bottom > offset);
      if (progress > 0) {
        setSaved(null);
        pending = progress >= 0.99 ? 0 : (offset - top) / height;
        window.clearTimeout(timer);
        timer = window.setTimeout(persist, 350);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(body);
    observer.observe(body.closest('article') ?? body);
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('pagehide', persist);
    return () => {
      persist();
      observer.disconnect();
      cancelAnimationFrame(restore);
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('pagehide', persist);
      header?.style.removeProperty('--reading-progress');
    };
  }, []);

  function dismiss() {
    setSaved(null);
    try {
      localStorage.removeItem('genelog:reading:' + location.pathname);
    } catch {
      /* Storage may be blocked. */
    }
  }
  function resume() {
    const body = document.querySelector('[data-post-body]');
    if (!body || !saved) return;
    const { top, height } = body.getBoundingClientRect();
    window.scrollBy({ top: top + height * saved - offset });
    setSaved(null);
  }
  return { reading, saved, resume, dismiss };
}

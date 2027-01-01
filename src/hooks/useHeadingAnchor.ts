'use client';

import { useTranslations } from 'next-intl';
import { type MouseEvent, useEffect, useRef, useState } from 'react';

const NOTICE_MS = 2000;

/**
 * Heading anchor that copies the section link
 * Client Hook
 * @returns Anchor href, the toast text and the click handler
 */
export function useHeadingAnchor(id: string) {
  const t = useTranslations('Post');
  const [notice, setNotice] = useState('');
  const timeout = useRef<number | undefined>(undefined);
  const mounted = useRef(true);
  const href = '#' + encodeURIComponent(id);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      window.clearTimeout(timeout.current);
    };
  }, []);

  async function copy() {
    const origin = location.pathname;
    try {
      await navigator.clipboard.writeText(
        new URL(href, window.location.href).href,
      );
      if (!mounted.current) return;
      setNotice(t('copied'));
    } catch {
      // The reader may have moved to another post while the copy was pending
      if (!mounted.current || location.pathname !== origin) return;
      // No clipboard access: at least put the section in the address bar
      location.hash = href;
      setNotice(t('copyFailed'));
    }
    window.clearTimeout(timeout.current);
    timeout.current = window.setTimeout(() => setNotice(''), NOTICE_MS);
  }

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    // Modifier clicks keep the browser's own behavior (new tab, jump)
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
      return;
    }
    event.preventDefault();
    void copy();
  }

  return { href, label: t('copyLink'), notice, handleClick };
}

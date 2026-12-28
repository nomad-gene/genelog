'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export function HeadingAnchor({ id }: { id: string }) {
  const t = useTranslations('Post');
  const [notice, setNotice] = useState('');
  const timeout = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timeout.current), []);
  const href = '#' + encodeURIComponent(id);

  async function copy() {
    try {
      await navigator.clipboard.writeText(
        new URL(href, window.location.href).href,
      );
      setNotice(t('copied'));
    } catch {
      location.hash = href;
      setNotice(t('copyFailed'));
    }
    window.clearTimeout(timeout.current);
    timeout.current = window.setTimeout(() => setNotice(''), 2000);
  }
  return (
    <a
      href={href}
      title={t('copyLink')}
      aria-label={t('copyLink')}
      onClick={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
          return;
        event.preventDefault();
        void copy();
      }}
      className="inline-block px-2 font-mono text-accent transition-opacity group-hover:opacity-100 focus:opacity-100 [@media(hover:hover)]:opacity-0"
    >
      <span aria-hidden="true">#</span>
      {notice &&
        createPortal(
          <output className="fixed bottom-20 left-1/2 z-20 -translate-x-1/2 rounded-xl bg-foreground px-4 py-2 font-sans text-sm font-medium whitespace-nowrap text-background empty:hidden">
            {notice}
          </output>,
          document.body,
        )}
    </a>
  );
}

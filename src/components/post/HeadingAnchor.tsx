'use client';

import { createPortal } from 'react-dom';
import { useHeadingAnchor } from '@/hooks/useHeadingAnchor';

type HeadingAnchorProps = { id: string };

/**
 * Heading "#" link
 * Client Component
 * @returns Anchor that copies the section URL, with a toast while the notice shows
 */
export function HeadingAnchor({ id }: HeadingAnchorProps) {
  const { href, label, notice, handleClick } = useHeadingAnchor(id);

  return (
    <a
      href={href}
      title={label}
      aria-label={label}
      onClick={handleClick}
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

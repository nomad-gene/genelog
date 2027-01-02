'use client';

import { useTranslations } from 'next-intl';
import { type ReactNode, useRef } from 'react';
import { BottomSheet } from '@/components/BottomSheet';
import type { TocItem } from '@/lib/mdx';
import { usePostToc } from '../_hooks/usePostToc';
import { useReadingPosition } from '../_hooks/useReadingPosition';
import { PostTocLinks } from './PostTocLinks';

type PostReadingToolsProps = { items: TocItem[]; children: ReactNode };

/**
 * Post reading tools
 * Client Component
 * @returns Body column with inline, sticky and floating TOCs plus the resume prompt
 */
export function PostReadingTools({ items, children }: PostReadingToolsProps) {
  const t = useTranslations('Post');
  const sheetRef = useRef<HTMLDialogElement>(null);
  const { reading, saved, resume, dismiss } = useReadingPosition();
  const activeId = usePostToc(items.map((item) => item.id));
  const activeText = items.find((item) => item.id === activeId)?.text;
  const hasToc = items.length > 0;

  return (
    <>
      <div className="max-w-[46rem] min-w-0">
        {saved !== null && (
          <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-20 flex -translate-x-1/2 items-center rounded-full border border-line bg-card text-sm whitespace-nowrap shadow-lg">
            <button
              type="button"
              onClick={resume}
              className="h-11 rounded-full pr-3 pl-5 font-semibold text-accent"
            >
              {t('resume')} ↓
            </button>
            <button
              type="button"
              onClick={dismiss}
              className="size-11 rounded-full text-muted hover:bg-soft"
              aria-label={t('dismiss')}
            >
              ✕
            </button>
          </div>
        )}
        {hasToc && (
          <details className="group mb-6 border-y border-line has-[~details]:mb-0 has-[~details]:border-b-0 lg:hidden">
            <summary className="flex min-h-12 list-none items-center gap-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
              {t('toc')}
              <span className="font-mono text-xs font-normal text-accent">
                {items.length}
              </span>
              <span
                aria-hidden="true"
                className="ml-auto font-mono text-muted transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <div className="pb-4">
              <PostTocLinks items={items} activeId={activeId} />
            </div>
          </details>
        )}
        {children}
      </div>
      {hasToc && (
        <>
          <aside className="hidden lg:block">
            <div className="sticky top-24 max-h-[calc(100dvh-7rem)] animate-rise overflow-y-auto [animation-delay:200ms]">
              <p className="mb-3 font-mono text-xs text-muted">
                # on this page
              </p>
              <PostTocLinks items={items} activeId={activeId} />
            </div>
          </aside>
          {reading && (
            <button
              type="button"
              onClick={() => sheetRef.current?.showModal()}
              aria-haspopup="dialog"
              className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 z-20 flex h-11 max-w-[calc(100vw-6rem)] items-center gap-2 rounded-full border border-line bg-card px-4 text-sm shadow-sm lg:hidden"
            >
              <span className="shrink-0 font-medium text-accent">
                {t('toc')}
              </span>
              <span className="truncate">{activeText}</span>
            </button>
          )}
          <BottomSheet
            dialogRef={sheetRef}
            label={t('toc')}
            closeLabel={t('closeToc')}
            breakpoint="lg"
          >
            <PostTocLinks
              items={items}
              activeId={activeId}
              onNavigate={() => sheetRef.current?.close()}
            />
          </BottomSheet>
        </>
      )}
    </>
  );
}

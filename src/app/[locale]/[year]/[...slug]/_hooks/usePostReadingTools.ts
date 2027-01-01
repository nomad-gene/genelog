'use client';

import { useRef } from 'react';
import type { TocItem } from '@/lib/mdx';
import { usePostToc } from './usePostToc';
import { useReadingPosition } from './useReadingPosition';

/**
 * Post reading tools state
 * Client Hook
 * @returns Current heading, TOC sheet controls and the resume prompt state
 */
export function usePostReadingTools(items: TocItem[]) {
  const sheetRef = useRef<HTMLDialogElement>(null);
  const { reading, saved, resume, dismiss } = useReadingPosition();
  const activeId = usePostToc(items.map((item) => item.id));

  return {
    hasToc: items.length > 0,
    activeId,
    activeText: items.find((item) => item.id === activeId)?.text,
    reading,
    saved: saved !== null,
    resume,
    dismiss,
    sheetRef,
    openSheet: () => sheetRef.current?.showModal(),
    closeSheet: () => sheetRef.current?.close(),
  };
}

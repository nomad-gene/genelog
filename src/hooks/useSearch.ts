'use client';

import type MiniSearch from 'minisearch';
import { useLocale, useTranslations } from 'next-intl';
import {
  type ChangeEvent,
  type KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from 'react';
import { useRouter } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { PATH } from '@/lib/paths';
import {
  highlightParts,
  resultExcerpt,
  SEARCH_INDEX_OPTIONS,
  SEARCH_LIMIT,
  type SearchDoc,
  type SearchHit,
} from '@/lib/search';

type IndexState =
  | { status: 'idle' | 'loading' | 'error' }
  | { status: 'ready'; index: MiniSearch<SearchDoc> };

// Fetched once per locale per page load, shared by every open
const indexCache = new Map<Locale, Promise<MiniSearch<SearchDoc>>>();

function loadIndex(locale: Locale) {
  let pending = indexCache.get(locale);
  if (!pending) {
    // The library and the index both load only once search is first opened
    pending = Promise.all([
      import('minisearch'),
      fetch(PATH.searchIndex(locale)).then((res) => {
        if (!res.ok) throw new Error(`search index: ${res.status}`);
        return res.text();
      }),
    ]).then(([{ default: MiniSearchClass }, json]) =>
      MiniSearchClass.loadJSON<SearchDoc>(json, SEARCH_INDEX_OPTIONS),
    );
    // A failed load may be retried on the next open
    pending.catch(() => indexCache.delete(locale));
    indexCache.set(locale, pending);
  }
  return pending;
}

/** True while the user is typing somewhere, so "/" stays a normal character. */
function isTypingTarget(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
  );
}

/**
 * Site search dialog state
 * Client Hook
 * @returns Open state, query, results, status message, refs and event handlers
 */
export function useSearch() {
  const locale = useLocale();
  const t = useTranslations('Search');
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [indexState, setIndexState] = useState<IndexState>({ status: 'idle' });
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  // Where focus was when search opened (a shortcut can open it from anywhere)
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const trimmed = query.trim();
  const results: SearchHit[] =
    indexState.status === 'ready' && trimmed
      ? indexState.index
          .search(trimmed)
          .slice(0, SEARCH_LIMIT)
          .map(({ id, title, description, snippet, date }) => ({
            id: String(id),
            title: highlightParts(title, trimmed),
            description: highlightParts(
              resultExcerpt(description, snippet, trimmed),
              trimmed,
            ),
            date,
          }))
      : [];

  // Status line under the results, also announced to screen readers
  const message =
    indexState.status === 'error'
      ? t('error')
      : indexState.status !== 'ready'
        ? t('loading')
        : !trimmed
          ? t('hint')
          : results.length === 0
            ? t('empty', { query: trimmed })
            : t('count', { count: results.length });

  // ⌘K / Ctrl+K anywhere, or "/" when not typing
  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      const modK =
        (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
      const slash =
        event.key === '/' &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !isTypingTarget(event.target);
      if ((!modK && !slash) || document.querySelector('dialog[open]')) return;
      event.preventDefault();
      setOpen(true);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;

    const opener = document.activeElement;
    returnFocusRef.current =
      opener instanceof HTMLElement && opener !== document.body ? opener : null;
    dialog.showModal();
    // A modal dialog doesn't stop the page behind it from scrolling
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = 'hidden';

    let cancelled = false;
    setIndexState((prev) =>
      prev.status === 'ready' ? prev : { status: 'loading' },
    );
    loadIndex(locale).then(
      (index) => {
        if (!cancelled) setIndexState({ status: 'ready', index });
      },
      () => {
        if (!cancelled) setIndexState({ status: 'error' });
      },
    );

    return () => {
      cancelled = true;
      root.style.overflow = prevOverflow;
    };
  }, [open, locale]);

  // Close on a backdrop click. Such a click lands on the <dialog> itself, but so does
  // a click whose press and release fall on different children (their common
  // ancestor), so both the press and the release must be on the backdrop.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;

    let pressedBackdrop = false;
    let releasedBackdrop = false;
    const onPointerDown = (event: PointerEvent) => {
      pressedBackdrop = event.target === dialog;
    };
    const onPointerUp = (event: PointerEvent) => {
      releasedBackdrop = event.target === dialog;
    };
    const onClick = (event: MouseEvent) => {
      if (pressedBackdrop && releasedBackdrop && event.target === dialog) {
        dialog.close();
      }
    };
    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    dialog.addEventListener('click', onClick);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
      dialog.removeEventListener('click', onClick);
    };
  }, [open]);

  const show = () => setOpen(true);

  // Esc and the close button go through dialog.close() → onClose
  const close = () => dialogRef.current?.close();

  const handleClose = () => {
    setOpen(false);
    setQuery('');
    const target = returnFocusRef.current;
    // Back to where the reader was; the trigger if that is gone or was nothing
    (target?.isConnected ? target : triggerRef.current)?.focus();
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
  };

  const resultLinks = () =>
    Array.from(listRef.current?.querySelectorAll('a') ?? []);

  // Input: ↓ moves into the results, Enter opens the top one
  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    // Composing Korean/Japanese: Enter and arrows belong to the IME
    if (event.nativeEvent.isComposing || results.length === 0) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      resultLinks()[0]?.focus();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      close();
      router.push(results[0].id);
    }
  };

  // Results: ↑/↓ move between links, ↑ from the first goes back to the input
  const handleResultKeyDown = (event: KeyboardEvent<HTMLAnchorElement>) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    const links = resultLinks();
    const next =
      links.indexOf(event.currentTarget) + (event.key === 'ArrowDown' ? 1 : -1);
    if (next < 0) inputRef.current?.focus();
    else links[Math.min(next, links.length - 1)]?.focus();
  };

  return {
    open,
    query,
    results,
    message,
    triggerRef,
    dialogRef,
    inputRef,
    listRef,
    show,
    close,
    handleClose,
    handleChange,
    handleInputKeyDown,
    handleResultKeyDown,
  };
}

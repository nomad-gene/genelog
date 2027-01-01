'use client';

import { useTranslations } from 'next-intl';
import { useSearch } from '@/hooks/useSearch';
import { Link } from '@/i18n/navigation';
import type { HighlightPart } from '@/lib/search';

/**
 * Search hit text with matches marked
 * Client Component
 * @returns Text parts, matching ones wrapped in <mark>
 */
function LayoutSearchHighlight({ parts }: { parts: HighlightPart[] }) {
  return parts.map((part, index) =>
    part.match ? (
      <mark key={index} className="rounded-sm bg-accent/15 text-accent">
        {part.text}
      </mark>
    ) : (
      part.text
    ),
  );
}

/**
 * Header search button and dialog
 * Client Component
 * @returns Search trigger, plus the search dialog while open
 */
export function LayoutSearch() {
  const t = useTranslations('Search');
  const {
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
  } = useSearch();

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={show}
        aria-label={t('open')}
        aria-keyshortcuts="Meta+K Control+K /"
        className="flex size-11 shrink-0 items-center justify-center gap-2 rounded-lg text-muted transition-colors hover:bg-soft hover:text-foreground md:h-9 md:w-auto md:border md:border-line md:px-2.5"
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="size-5 md:size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <kbd
          aria-hidden="true"
          className="hidden rounded border border-line px-1.5 font-mono text-[11px] leading-5 md:inline"
        >
          /
        </kbd>
      </button>

      {open ? (
        <dialog
          ref={dialogRef}
          onClose={handleClose}
          aria-label={t('open')}
          className="m-0 h-dvh max-h-none w-full max-w-none bg-card p-0 text-foreground backdrop:bg-black/40 backdrop:backdrop-blur-sm md:mx-auto md:mt-[12vh] md:h-auto md:max-h-[70vh] md:max-w-xl md:rounded-2xl md:border md:border-line md:shadow-2xl"
        >
          <div className="flex h-full flex-col md:max-h-[70vh]">
            <div className="flex items-center gap-3 border-b border-line px-4">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-muted"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                ref={inputRef}
                type="search"
                maxLength={200}
                aria-label={t('open')}
                value={query}
                onChange={handleChange}
                onKeyDown={handleInputKeyDown}
                placeholder={t('placeholder')}
                autoComplete="off"
                spellCheck={false}
                className="h-14 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
              />
              <button
                type="button"
                onClick={close}
                aria-label={t('close')}
                className="size-11 shrink-0 rounded-md border-line font-mono text-base leading-5 text-muted transition-colors hover:bg-soft hover:text-foreground md:size-auto md:border md:px-1.5 md:text-[11px]"
              >
                {/* Phones have no Esc key */}
                <span aria-hidden="true" className="md:hidden">
                  ✕
                </span>
                <span aria-hidden="true" className="hidden md:inline">
                  Esc
                </span>
              </button>
            </div>

            <ul
              ref={listRef}
              aria-label={t('open')}
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2 empty:hidden"
            >
              {results.map((hit) => (
                <li key={hit.id}>
                  <Link
                    href={hit.id}
                    onClick={close}
                    onKeyDown={handleResultKeyDown}
                    className="block rounded-xl px-3 py-2.5 outline-none hover:bg-soft focus-visible:bg-soft focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="truncate font-semibold">
                        <LayoutSearchHighlight parts={hit.title} />
                      </span>
                      <span className="shrink-0 font-mono text-xs text-muted">
                        {hit.date}
                      </span>
                    </span>
                    <span className="mt-0.5 line-clamp-2 text-sm text-muted">
                      <LayoutSearchHighlight parts={hit.description} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <output
              aria-live="polite"
              className="border-t border-line px-4 py-2.5 font-mono text-xs text-muted"
            >
              {message}
            </output>
          </div>
        </dialog>
      ) : null}
    </>
  );
}

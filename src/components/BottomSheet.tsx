'use client';

import { type ReactNode, type RefObject, useEffect } from 'react';

type Props = {
  dialogRef: RefObject<HTMLDialogElement | null>;
  label: string;
  closeLabel: string;
  children: ReactNode;
  breakpoint: 'md' | 'lg';
};

export function BottomSheet({
  dialogRef,
  label,
  closeLabel,
  children,
  breakpoint,
}: Props) {
  useEffect(() => {
    const query = window.matchMedia(
      breakpoint === 'md' ? '(min-width: 48rem)' : '(min-width: 64rem)',
    );
    const close = () => {
      if (query.matches) dialogRef.current?.close();
    };
    query.addEventListener('change', close);
    return () => query.removeEventListener('change', close);
  }, [breakpoint, dialogRef]);

  return (
    <dialog
      ref={dialogRef}
      aria-label={label}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 text-foreground backdrop:bg-black/30 backdrop:backdrop-blur-sm"
    >
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => dialogRef.current?.close()}
        className="absolute inset-0 cursor-default"
      />
      <div className="absolute inset-x-0 bottom-0 max-h-[85dvh] [animation:sheet-slide-up_0.22s_ease-out] overflow-y-auto overscroll-contain rounded-t-3xl border-t border-line bg-card px-4 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between bg-card py-2 pl-2">
          <p className="font-mono text-xs text-muted">{label}</p>
          <button
            type="button"
            className="size-11 rounded-full text-muted hover:bg-soft"
            aria-label={closeLabel}
            onClick={() => dialogRef.current?.close()}
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useImageZoom } from '@/hooks/useImageZoom';

type MdxImageZoomProps = {
  src: string;
  alt: string;
  children: ReactNode;
};

/**
 * Click-to-zoom wrapper for a post image
 * Client Component
 * @returns The image as a button, plus a full-screen zoomable viewer while open
 */
export function MdxImageZoom({ src, alt, children }: MdxImageZoomProps) {
  const t = useTranslations('Post');
  const { open, triggerRef, dialogRef, imageRef, show, close, handleClose } =
    useImageZoom();

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={show}
        aria-label={alt ? `${t('zoomImage')}: ${alt}` : t('zoomImage')}
        className="block w-full cursor-zoom-in rounded-xl"
      >
        {children}
      </button>
      {/* Portaled: MDX images sit inside <p>, where a <dialog> isn't allowed */}
      {open
        ? createPortal(
            <dialog
              ref={dialogRef}
              onClose={handleClose}
              aria-label={alt || t('zoomImage')}
              className="fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none touch-none overflow-hidden bg-transparent p-0 backdrop:bg-black/85"
            >
              {/* First in order so the dialog focuses it on open */}
              <button
                type="button"
                onClick={close}
                aria-label={t('closeImage')}
                className="absolute top-3 right-3 z-10 grid size-10 place-items-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/70"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
              {/* Backdrop: a click only lands here when the press starts and ends on it, so a pan never closes the viewer */}
              <button
                type="button"
                tabIndex={-1}
                aria-hidden="true"
                onClick={close}
                className="absolute inset-0 cursor-zoom-out"
              />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4 md:p-12">
                <Image
                  ref={imageRef}
                  src={src}
                  alt={alt}
                  width={1200}
                  height={800}
                  sizes="100vw"
                  draggable={false}
                  className="pointer-events-auto h-auto max-h-full w-auto max-w-full select-none"
                />
              </div>
              {alt ? (
                <p className="pointer-events-none absolute inset-x-0 bottom-4 px-6 text-center text-sm text-white/80">
                  {alt}
                </p>
              ) : null}
            </dialog>,
            document.body,
          )
        : null}
    </>
  );
}

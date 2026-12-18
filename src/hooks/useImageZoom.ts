'use client';

import type { PanzoomObject } from '@panzoom/panzoom';
import { useEffect, useRef, useState } from 'react';

const MAX_SCALE = 5;
const DOUBLE_CLICK_SCALE = 2.5;

/**
 * Full-screen image viewer with zoom and pan
 * Client Hook
 * @returns Open state, refs for the trigger/dialog/image, and open/close handlers
 */
export function useImageZoom() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const image = imageRef.current;
    if (!open || !dialog || !image) return;

    dialog.showModal();
    // A modal dialog doesn't stop the page behind it from scrolling
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = 'hidden';

    let panzoom: PanzoomObject | undefined;
    let cancelled = false;
    const onDoubleClick = (event: globalThis.MouseEvent) => {
      if (!panzoom) return;
      if (panzoom.getScale() > 1) panzoom.reset({ animate: true });
      else panzoom.zoomToPoint(DOUBLE_CLICK_SCALE, event, { animate: true });
    };
    const onWheel = (event: WheelEvent) => panzoom?.zoomWithWheel(event);

    (async () => {
      // Loaded only when a reader actually opens an image
      const { default: Panzoom } = await import('@panzoom/panzoom');
      if (cancelled) return;
      panzoom = Panzoom(image, {
        minScale: 1,
        maxScale: MAX_SCALE,
        panOnlyWhenZoomed: true,
        cursor: 'grab',
      });
      // On the whole dialog so the wheel also zooms over the backdrop
      dialog.addEventListener('wheel', onWheel, { passive: false });
      image.addEventListener('dblclick', onDoubleClick);
    })();

    return () => {
      cancelled = true;
      dialog.removeEventListener('wheel', onWheel);
      image.removeEventListener('dblclick', onDoubleClick);
      panzoom?.destroy();
      root.style.overflow = prevOverflow;
    };
  }, [open]);

  const show = () => setOpen(true);

  // Esc, the close button and backdrop clicks all go through dialog.close() → onClose
  const close = () => dialogRef.current?.close();

  const handleClose = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  return {
    open,
    triggerRef,
    dialogRef,
    imageRef,
    show,
    close,
    handleClose,
  };
}

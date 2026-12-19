'use client';

import type { PanzoomObject } from '@panzoom/panzoom';
import { useEffect, useRef, useState } from 'react';

const MAX_SCALE = 5;
const DOUBLE_CLICK_SCALE = 2.5;
// Screen pixels moved per arrow key press
const KEY_PAN_STEP = 60;

/**
 * Snaps the image back to center once it is at 1x.
 * panOnlyWhenZoomed blocks dragging at 1x, so an offset left over from
 * zooming back out could otherwise never be undone.
 */
function recenter(panzoom: PanzoomObject | null) {
  if (!panzoom || panzoom.getScale() > 1) return;
  const { x, y } = panzoom.getPan();
  if (x !== 0 || y !== 0) panzoom.reset({ animate: true });
}

/**
 * Full-screen image viewer with zoom and pan
 * Client Hook
 * @returns Open state, element refs, open/close handlers and zoom controls
 */
export function useImageZoom() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panzoomRef = useRef<PanzoomObject | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const image = imageRef.current;
    if (!open || !dialog || !image) return;

    dialog.showModal();
    // showModal focuses the first control (zoom out); start on close instead
    closeButtonRef.current?.focus();
    // A modal dialog doesn't stop the page behind it from scrolling
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = 'hidden';

    let cancelled = false;
    const onPanzoomEnd = () => recenter(panzoomRef.current);
    const onWheel = (event: WheelEvent) => {
      panzoomRef.current?.zoomWithWheel(event);
      recenter(panzoomRef.current);
    };
    const onDoubleClick = (event: MouseEvent) => {
      const panzoom = panzoomRef.current;
      if (!panzoom) return;
      if (panzoom.getScale() > 1) panzoom.reset({ animate: true });
      else panzoom.zoomToPoint(DOUBLE_CLICK_SCALE, event, { animate: true });
    };
    const onKeyDown = (event: KeyboardEvent) => {
      const panzoom = panzoomRef.current;
      if (!panzoom || event.altKey || event.ctrlKey || event.metaKey) return;
      // Pan values are in the image's unscaled units
      const step = KEY_PAN_STEP / panzoom.getScale();
      const pans: Record<string, [number, number]> = {
        ArrowLeft: [step, 0],
        ArrowRight: [-step, 0],
        ArrowUp: [0, step],
        ArrowDown: [0, -step],
      };
      if (event.key === '+' || event.key === '=') panzoom.zoomIn();
      else if (event.key === '-') {
        panzoom.zoomOut();
        recenter(panzoom);
      } else if (event.key === '0') panzoom.reset();
      else if (event.key in pans) {
        const [dx, dy] = pans[event.key];
        panzoom.pan(dx, dy, { relative: true });
      } else return;
      event.preventDefault();
    };

    (async () => {
      // Loaded only when a reader actually opens an image
      const { default: Panzoom } = await import('@panzoom/panzoom');
      if (cancelled) return;
      panzoomRef.current = Panzoom(image, {
        minScale: 1,
        maxScale: MAX_SCALE,
        panOnlyWhenZoomed: true,
        cursor: 'grab',
      });
      // On the whole dialog so the wheel also zooms over the backdrop
      dialog.addEventListener('wheel', onWheel, { passive: false });
      dialog.addEventListener('keydown', onKeyDown);
      image.addEventListener('dblclick', onDoubleClick);
      // Fires when a drag or pinch ends
      image.addEventListener('panzoomend', onPanzoomEnd);
    })();

    return () => {
      cancelled = true;
      dialog.removeEventListener('wheel', onWheel);
      dialog.removeEventListener('keydown', onKeyDown);
      image.removeEventListener('dblclick', onDoubleClick);
      image.removeEventListener('panzoomend', onPanzoomEnd);
      panzoomRef.current?.destroy();
      panzoomRef.current = null;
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

  const zoomIn = () => panzoomRef.current?.zoomIn();

  const zoomOut = () => {
    panzoomRef.current?.zoomOut();
    recenter(panzoomRef.current);
  };

  const resetZoom = () => panzoomRef.current?.reset();

  return {
    open,
    triggerRef,
    dialogRef,
    imageRef,
    closeButtonRef,
    show,
    close,
    handleClose,
    zoomIn,
    zoomOut,
    resetZoom,
  };
}

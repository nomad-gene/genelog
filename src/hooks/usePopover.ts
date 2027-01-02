'use client';

import { useEffect, useRef, useState } from 'react';

type Anchor = { top: number; right: number };

/**
 * Popover / sheet state shared by the header menus
 * Client Hook
 * @returns Open state, toggle/close, trigger and panel refs, and the panel anchor
 */
export function usePopover() {
  const [open, setOpen] = useState(false);
  const [anchor, setAnchor] = useState<Anchor | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = () => setOpen(false);

  const toggle = () => {
    // Measure on open so the portal panel sits right under its trigger
    const rect = triggerRef.current?.getBoundingClientRect();
    if (!open && rect) {
      setAnchor({
        top: rect.bottom + 8,
        right: document.documentElement.clientWidth - rect.right,
      });
    }
    setOpen((prev) => !prev);
  };

  useEffect(() => {
    if (!open) return;

    // The panel is portaled to <body>, so move keyboard focus into it
    panelRef.current
      ?.querySelector<HTMLElement>('a[href], button:not([disabled])')
      ?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      triggerRef.current?.focus();
    };
    // The anchor goes stale when the width changes; just close.
    // Height-only resizes (mobile address bar showing/hiding on scroll) are ignored.
    const openedWidth = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth !== openedWidth) setOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return { open, toggle, close, triggerRef, panelRef, anchor };
}

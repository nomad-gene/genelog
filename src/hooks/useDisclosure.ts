'use client';

import { useState } from 'react';

/**
 * Open/closed state of a collapsible block
 * Client Hook
 * @returns Whether it is open and a toggle
 */
export function useDisclosure(initialOpen: boolean) {
  const [open, setOpen] = useState(initialOpen);
  return { open, toggle: () => setOpen((value) => !value) };
}

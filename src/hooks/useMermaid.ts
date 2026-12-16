'use client';

import { useTheme } from 'next-themes';
import { useEffect, useId, useState } from 'react';

type MermaidState =
  | { status: 'loading' }
  | { status: 'ready'; svg: string }
  | { status: 'error' };

/**
 * Mermaid diagram renderer
 * Client Hook
 * @returns Render status and the SVG markup once ready, redrawn on theme change
 */
export function useMermaid(chart: string) {
  const { resolvedTheme } = useTheme();
  // useId contains ":" which is not valid in the SVG element id mermaid creates
  const id = `mermaid-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const [state, setState] = useState<MermaidState>({ status: 'loading' });

  useEffect(() => {
    // resolvedTheme is undefined until next-themes has read the stored theme
    if (!resolvedTheme) return;
    let cancelled = false;

    (async () => {
      try {
        // Loaded only on pages that actually contain a diagram
        const { default: mermaid } = await import('mermaid');
        mermaid.initialize({
          startOnLoad: false,
          // strict escapes HTML in labels and disables click handlers
          securityLevel: 'strict',
          // Throw on bad syntax instead of injecting mermaid's own error graphic into the page
          suppressErrorRendering: true,
          theme: resolvedTheme === 'dark' ? 'dark' : 'neutral',
          fontFamily: 'var(--font-sans)',
        });
        const { svg } = await mermaid.render(id, chart);
        if (!cancelled) setState({ status: 'ready', svg });
      } catch {
        if (!cancelled) setState({ status: 'error' });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [chart, id, resolvedTheme]);

  return state;
}

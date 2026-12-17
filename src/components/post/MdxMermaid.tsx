'use client';

import { useTranslations } from 'next-intl';
import { useMermaid } from '@/hooks/useMermaid';

type MdxMermaidProps = {
  chart: string;
};

/**
 * Mermaid diagram from a ```mermaid code block
 * Client Component
 * @returns Rendered diagram, or the source when it fails to render
 */
export function MdxMermaid({ chart }: MdxMermaidProps) {
  const t = useTranslations('Post');
  const state = useMermaid(chart);

  if (state.status === 'error') {
    return (
      <figure className="my-7 overflow-hidden rounded-xl border border-line bg-soft/60">
        <figcaption className="border-b border-line px-5 py-2.5 font-mono text-xs text-muted">
          mermaid · {t('mermaidError')}
        </figcaption>
        <pre className="overflow-x-auto px-5 py-4 font-mono text-[13.5px] leading-[1.7]">
          {chart}
        </pre>
      </figure>
    );
  }

  return (
    <figure
      aria-busy={state.status === 'loading'}
      className="my-7 flex min-h-32 justify-center overflow-x-auto rounded-xl border border-line px-4 py-6"
    >
      {state.status === 'ready' ? (
        <div
          className="[&_svg]:h-auto [&_svg]:max-w-full"
          // mermaid output, rendered with securityLevel "strict"
          dangerouslySetInnerHTML={{ __html: state.svg }}
        />
      ) : (
        <span className="self-center font-mono text-xs text-muted">
          diagram loading…
        </span>
      )}
    </figure>
  );
}

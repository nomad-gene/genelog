import { getTranslations } from 'next-intl/server';
import { getPostContent } from '../_hooks/usePost';
import { PostTocLinks } from './PostTocLinks';

type PostTocProps = {
  year: string;
  slug: string[];
  /** `inline`: collapsible box above the body (below lg). `sidebar`: sticky column (lg and up). */
  variant: 'inline' | 'sidebar';
};

/**
 * Table of contents
 * Server Component
 * @returns Collapsible TOC on small screens or a sticky sidebar on large ones
 */
export async function PostToc({ year, slug, variant }: PostTocProps) {
  const t = await getTranslations('Post');
  const { toc } = await getPostContent(year, slug);
  if (toc.length === 0) return null;

  if (variant === 'inline') {
    return (
      <details className="group mb-10 rounded-xl border border-line bg-card/60 lg:hidden">
        <summary className="flex list-none items-center justify-between px-5 py-3.5 text-sm font-semibold [&::-webkit-details-marker]:hidden">
          {t('toc')}
          <span
            aria-hidden="true"
            className="font-mono text-muted transition-transform group-open:rotate-45"
          >
            +
          </span>
        </summary>
        <div className="border-t border-line px-5 py-4">
          <PostTocLinks items={toc} />
        </div>
      </details>
    );
  }

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-24 animate-rise [animation-delay:200ms]">
        <p className="mb-3 font-mono text-xs tracking-wide text-muted uppercase">
          On this page
        </p>
        <PostTocLinks items={toc} />
      </div>
    </aside>
  );
}

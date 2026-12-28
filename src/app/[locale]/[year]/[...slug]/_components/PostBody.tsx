import 'katex/dist/katex.min.css';
import { getPostContent } from '../_hooks/usePost';

type PostBodyProps = {
  year: string;
  slug: string[];
};

/**
 * Post body
 * Server Component
 * @returns MDX content rendered with the shared post components
 */
export async function PostBody({ year, slug }: PostBodyProps) {
  const { content, lang } = await getPostContent(year, slug);

  // Long display formulas scroll sideways instead of overflowing on narrow screens
  return (
    <div
      data-post-body=""
      lang={lang}
      className="animate-rise text-[16.5px] [overflow-wrap:anywhere] break-keep text-foreground/90 [animation-delay:120ms] [&_.katex-display]:overflow-x-auto [&_.katex-display]:overflow-y-hidden [&_.katex-display]:py-1"
    >
      {content}
    </div>
  );
}

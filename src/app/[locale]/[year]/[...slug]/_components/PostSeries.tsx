import { Link } from '@/i18n/navigation';
import { usePost } from '../_hooks/usePost';

type PostSeriesProps = {
  year: string;
  slug: string[];
};

/**
 * Series box
 * Server Component
 * @returns The series this post belongs to, with every part listed in order
 */
export function PostSeries({ year, slug }: PostSeriesProps) {
  const { post, seriesPosts, seriesIndex, seriesHref } = usePost(year, slug);
  if (!post.series || seriesPosts.length < 2) return null;

  return (
    <details className="group mb-6 border-y border-line">
      <summary className="flex min-h-12 list-none items-center gap-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
        <span>{post.series}</span>
        <span className="shrink-0 font-mono text-xs font-normal text-accent">
          {seriesIndex + 1} / {seriesPosts.length}
        </span>
        <span
          aria-hidden="true"
          className="ml-auto font-mono text-muted transition-transform group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <ol className="space-y-2 pb-3 text-[14.5px]">
        {seriesPosts.map((item, index) => {
          const current = index === seriesIndex;
          return (
            <li key={item.url} className="flex gap-3">
              <span className="w-5 shrink-0 pt-0.5 text-right font-mono text-xs text-muted">
                {index + 1}
              </span>
              {current ? (
                <span aria-current="page" className="font-semibold text-accent">
                  {item.title}
                </span>
              ) : (
                <Link
                  href={item.url}
                  className="text-muted transition-colors hover:text-foreground"
                >
                  {item.title}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
      {seriesHref && (
        <Link
          href={seriesHref}
          className="mb-4 inline-block font-mono text-xs text-accent"
        >
          series/ →
        </Link>
      )}
    </details>
  );
}

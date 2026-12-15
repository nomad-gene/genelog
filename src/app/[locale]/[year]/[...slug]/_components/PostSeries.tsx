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
    <section
      aria-label="Series"
      className="mb-10 rounded-xl border border-line bg-card/60 p-5"
    >
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-sm font-semibold">
          <span className="mr-2 font-mono text-xs font-normal text-accent">
            series
          </span>
          {seriesHref ? (
            <Link
              href={seriesHref}
              className="transition-colors hover:text-accent"
            >
              {post.series}
            </Link>
          ) : (
            post.series
          )}
        </p>
        <span className="font-mono text-xs text-muted">
          {seriesIndex + 1} / {seriesPosts.length}
        </span>
      </div>
      <ol className="mt-3 space-y-1 text-[14.5px]">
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
    </section>
  );
}

import { PostLangBadge } from '@/components/post/PostLangBadge';
import { Link } from '@/i18n/navigation';
import { useSeriesDetail } from '../_hooks/useSeriesDetail';

type SeriesDetailListProps = {
  slug: string;
};

/**
 * Series parts
 * Server Component
 * @returns Numbered list of the parts, part 1 first
 */
export function SeriesDetailList({ slug }: SeriesDetailListProps) {
  const { parts } = useSeriesDetail(slug);

  return (
    <ol className="mt-10 animate-rise border-t border-line [animation-delay:120ms]">
      {parts.map((post, index) => (
        <li key={post.url}>
          <Link
            href={post.url}
            className="group -mx-3 grid grid-cols-[3rem_minmax(0,1fr)] gap-4 rounded-xl border-b border-line px-3 py-6 transition-colors hover:bg-soft/60 sm:grid-cols-[4rem_minmax(0,1fr)_6.5rem]"
          >
            <span className="font-mono text-[26px] leading-none font-medium text-accent">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <h2 className="flex items-center gap-2 text-[18px] leading-[1.45] font-semibold tracking-[-0.02em] group-hover:text-accent">
                {post.title}
                <PostLangBadge lang={post.lang} />
              </h2>
              <p className="mt-1.5 text-[15px] leading-[1.7] text-muted">
                {post.description}
              </p>
            </div>
            <time
              dateTime={post.date}
              className="font-mono text-[13px] text-muted max-sm:col-start-2 sm:pt-1 sm:text-right"
            >
              {post.date}
            </time>
          </Link>
        </li>
      ))}
    </ol>
  );
}

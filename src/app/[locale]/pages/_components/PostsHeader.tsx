import { usePosts } from '../_hooks/usePosts';

type PostsHeaderProps = {
  page: number;
};

/**
 * Post list header
 * Server Component
 * @returns Title with total count and current page
 */
export function PostsHeader({ page }: PostsHeaderProps) {
  const { totalCount, totalPages } = usePosts(page);

  return (
    <header className="animate-rise">
      <p className="font-mono text-xs tracking-wide text-muted uppercase">
        All posts
      </p>
      <h1 className="mt-3 text-[34px] font-bold tracking-[-0.03em] sm:text-[42px]">
        Posts
      </h1>
      <p className="mt-3 font-mono text-sm text-muted">
        {totalCount}개의 글 · {page} / {totalPages}
      </p>
    </header>
  );
}

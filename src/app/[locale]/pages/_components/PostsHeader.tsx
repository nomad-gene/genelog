import { useTranslations } from 'next-intl';
import { PromptLine } from '@/components/PromptLine';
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
  const t = useTranslations();
  const { totalCount, totalPages } = usePosts(page);

  return (
    <header className="animate-rise">
      <PromptLine command={'ls posts/'} />
      <h1 className="mt-3 text-[34px] font-bold tracking-[-0.03em] sm:text-[42px]">
        Posts
      </h1>
      <p className="mt-3 font-mono text-sm text-muted">
        {t('Common.postCount', { count: totalCount })}{' '}
        {totalPages > 1 && (
          <> · {t('Posts.pageOf', { page, total: totalPages })}</>
        )}
      </p>
    </header>
  );
}

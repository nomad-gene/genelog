import { useTranslations } from 'next-intl';
import { PostRow } from '@/components/post/PostRow';
import { useHome } from '../_hooks/useHome';
import { HomeLatestFilter } from './HomeLatestFilter';

/**
 * Home latest posts
 * Server Component
 * @returns Newest posts as rows with a category filter, or an empty notice
 */
export function HomeLatest() {
  const { latestPosts } = useHome();
  const t = useTranslations('Common');
  return (
    <section className="animate-rise [animation-delay:300ms]">
      {latestPosts.length ? (
        <HomeLatestFilter
          rows={latestPosts.map((post) => ({
            url: post.url,
            category: post.category[0],
            label: post.categoryLabels[0],
            content: <PostRow post={post} />,
          }))}
        />
      ) : (
        <p className="text-muted">{t('empty')}</p>
      )}
    </section>
  );
}

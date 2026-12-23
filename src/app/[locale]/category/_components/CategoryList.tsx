import { useTranslations } from 'next-intl';
import { PostRow } from '@/components/post/PostRow';
import { useCategory } from '../_hooks/useCategory';

type CategoryListProps = {
  /** Category slugs from the URL, e.g. ['dev', 'language'] */
  path: string[];
};

/**
 * Category post list
 * Server Component
 * @returns Post rows in the category, or an empty note
 */
export function CategoryList({ path }: CategoryListProps) {
  const t = useTranslations('Common');
  const { posts } = useCategory(path);

  if (posts.length === 0) {
    return <p className="mt-12 font-mono text-sm text-muted">{t('empty')}</p>;
  }

  return (
    <div className="mt-8 animate-rise border-t border-line [animation-delay:160ms]">
      {posts.map((post) => (
        <PostRow key={post.url} post={post} />
      ))}
    </div>
  );
}

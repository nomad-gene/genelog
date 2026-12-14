import { PostRow } from '@/components/post/PostRow';
import { useCategory } from '../_hooks/useCategory';

type CategoryListProps = {
  category: string;
  subcategory?: string;
};

/**
 * Category post list
 * Server Component
 * @returns Post rows in the category, or an empty note
 */
export function CategoryList({ category, subcategory }: CategoryListProps) {
  const { posts } = useCategory(category, subcategory);

  if (posts.length === 0) {
    return (
      <p className="mt-12 font-mono text-sm text-muted">아직 글이 없어요.</p>
    );
  }

  return (
    <div className="mt-8 animate-rise border-t border-line [animation-delay:160ms]">
      {posts.map((post) => (
        <PostRow key={post.url} post={post} />
      ))}
    </div>
  );
}

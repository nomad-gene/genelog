import { PostRow } from '@/components/post/PostRow';
import { usePosts } from '../_hooks/usePosts';

type PostsListProps = {
  page: number;
};

/**
 * Post list rows
 * Server Component
 * @returns Posts on the current page
 */
export function PostsList({ page }: PostsListProps) {
  const { posts } = usePosts(page);

  if (posts.length === 0) {
    return <p className="mt-10 font-mono text-sm text-muted">No posts yet.</p>;
  }

  return (
    <div className="mt-8 animate-rise border-t border-line [animation-delay:120ms]">
      {posts.map((post) => (
        <PostRow key={post.url} post={post} />
      ))}
    </div>
  );
}

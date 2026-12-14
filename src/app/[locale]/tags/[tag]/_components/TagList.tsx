import { PostRow } from '@/components/post/PostRow';
import { useTag } from '../_hooks/useTag';

type TagListProps = {
  tag: string;
};

/**
 * Tag post list
 * Server Component
 * @returns Post rows with the tag
 */
export function TagList({ tag }: TagListProps) {
  const { posts } = useTag(tag);

  return (
    <div className="mt-8 animate-rise border-t border-line [animation-delay:120ms]">
      {posts.map((post) => (
        <PostRow key={post.url} post={post} />
      ))}
    </div>
  );
}

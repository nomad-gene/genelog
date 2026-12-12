import { PostsHeader } from './PostsHeader';
import { PostsList } from './PostsList';
import { PostsPagination } from './PostsPagination';

type ParentViewComponentProps = {
  page: number;
};

/**
 * Post list view
 * Server Component
 * @returns Header, post rows and pagination
 */
export function ParentViewComponent({ page }: ParentViewComponentProps) {
  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-6 pt-16 pb-24">
      <PostsHeader page={page} />
      <PostsList page={page} />
      <PostsPagination page={page} />
    </div>
  );
}

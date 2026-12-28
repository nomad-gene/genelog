import { CategorySidebar } from '@/components/category/CategorySidebar';
import { PostsHeader } from './PostsHeader';
import { PostsList } from './PostsList';
import { PostsNav } from './PostsNav';
import { PostsPagination } from './PostsPagination';

type ParentViewComponentProps = {
  page: number;
};

/**
 * Post list view
 * Server Component
 * @returns Category sidebar next to the header, category tabs, post rows and pagination
 */
export function ParentViewComponent({ page }: ParentViewComponentProps) {
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-6 pt-16 pb-24">
      <CategorySidebar mobileBlock={false}>
        <PostsHeader page={page} />
        <PostsNav />
        <PostsList page={page} />
        <PostsPagination page={page} />
      </CategorySidebar>
    </div>
  );
}

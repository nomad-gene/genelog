import { CategoryTabs } from '@/components/post/CategoryTabs';

/**
 * Category tabs on the post list
 * Server Component
 * @returns Shared category tabs with "All" active
 */
export function PostsNav() {
  return (
    <div className="mt-6 animate-rise [animation-delay:80ms] lg:hidden lg:sidebar-closed:block">
      <CategoryTabs />
    </div>
  );
}

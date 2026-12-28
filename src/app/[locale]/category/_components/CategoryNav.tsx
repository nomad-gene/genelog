import { CategoryTabs } from '@/components/post/CategoryTabs';
import { useCategory } from '../_hooks/useCategory';

type CategoryNavProps = {
  /** Category slugs from the URL, e.g. ['dev', 'language'] */
  path: string[];
};

/**
 * Top-level category tabs on a category page
 * Server Component
 * @returns Shared category tabs with the current one active
 */
export function CategoryNav({ path }: CategoryNavProps) {
  const { top } = useCategory(path);

  return (
    <div className="mt-6 animate-rise [animation-delay:80ms] lg:hidden lg:sidebar-closed:block">
      <CategoryTabs active={top} />
    </div>
  );
}

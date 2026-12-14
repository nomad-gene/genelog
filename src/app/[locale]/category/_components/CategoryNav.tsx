import { CategoryTabs } from '@/components/post/CategoryTabs';
import { useCategory } from '../_hooks/useCategory';

type CategoryNavProps = {
  category: string;
  subcategory?: string;
};

/**
 * Top-level category tabs on a category page
 * Server Component
 * @returns Shared category tabs with the current one active
 */
export function CategoryNav({ category, subcategory }: CategoryNavProps) {
  const { category: active } = useCategory(category, subcategory);

  return (
    <div className="mt-10 animate-rise [animation-delay:80ms]">
      <CategoryTabs active={active} />
    </div>
  );
}

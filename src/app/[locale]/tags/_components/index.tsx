import { CategorySidebar } from '@/components/category/CategorySidebar';
import { TagsCloud } from './TagsCloud';
import { TagsHeader } from './TagsHeader';

/**
 * All tags view
 * Server Component
 * @returns Category sidebar next to the header and the tag list
 */
export function ParentViewComponent() {
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-6 pt-16 pb-24">
      <CategorySidebar>
        <TagsHeader />
        <TagsCloud />
      </CategorySidebar>
    </div>
  );
}

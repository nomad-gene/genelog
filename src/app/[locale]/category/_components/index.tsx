import { CategoryChips } from './CategoryChips';
import { CategoryHeader } from './CategoryHeader';
import { CategoryList } from './CategoryList';
import { CategoryNav } from './CategoryNav';

type ParentViewComponentProps = {
  category: string;
  subcategory?: string;
};

/**
 * Category list view
 * Server Component
 * @returns Header, category tabs, subcategory chips and the post list
 */
export function ParentViewComponent({
  category,
  subcategory,
}: ParentViewComponentProps) {
  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-6 pt-16 pb-24">
      <CategoryHeader category={category} subcategory={subcategory} />
      <CategoryNav category={category} subcategory={subcategory} />
      <CategoryChips category={category} subcategory={subcategory} />
      <CategoryList category={category} subcategory={subcategory} />
    </div>
  );
}

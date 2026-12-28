import { CategorySidebar } from '@/components/category/CategorySidebar';
import { CategoryChips } from './CategoryChips';
import { CategoryHeader } from './CategoryHeader';
import { CategoryList } from './CategoryList';
import { CategoryNav } from './CategoryNav';

type ParentViewComponentProps = {
  /** Category slugs from the URL, e.g. ['dev', 'language'] */
  path: string[];
};

/**
 * Category list view
 * Server Component
 * @returns Header, category tabs, child category chips and the post list
 */
export function ParentViewComponent({ path }: ParentViewComponentProps) {
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-6 pt-16 pb-24">
      <CategorySidebar mobileBlock={false} active={path}>
        <CategoryHeader path={path} />
        <CategoryNav path={path} />
        <CategoryChips path={path} />
        <CategoryList path={path} />
      </CategorySidebar>
    </div>
  );
}

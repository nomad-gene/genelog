import { CategorySidebar } from '@/components/category/CategorySidebar';
import { TagHeader } from './TagHeader';
import { TagList } from './TagList';

type ParentViewComponentProps = {
  tag: string;
};

/**
 * Tag view
 * Server Component
 * @returns Category sidebar next to the header and posts with the tag
 */
export function ParentViewComponent({ tag }: ParentViewComponentProps) {
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-6 pt-16 pb-24">
      <CategorySidebar>
        <TagHeader tag={tag} />
        <TagList tag={tag} />
      </CategorySidebar>
    </div>
  );
}

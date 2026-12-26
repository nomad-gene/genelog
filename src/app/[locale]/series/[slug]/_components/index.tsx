import { CategorySidebar } from '@/components/category/CategorySidebar';
import { SeriesDetailHeader } from './SeriesDetailHeader';
import { SeriesDetailList } from './SeriesDetailList';

type ParentViewComponentProps = {
  slug: string;
};

/**
 * Series detail view
 * Server Component
 * @returns Category sidebar next to the header and the parts in order
 */
export function ParentViewComponent({ slug }: ParentViewComponentProps) {
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-6 pt-16 pb-24">
      <CategorySidebar>
        <SeriesDetailHeader slug={slug} />
        <SeriesDetailList slug={slug} />
      </CategorySidebar>
    </div>
  );
}

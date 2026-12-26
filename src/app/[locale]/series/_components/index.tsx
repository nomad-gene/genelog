import { CategorySidebar } from '@/components/category/CategorySidebar';
import { SeriesCards } from './SeriesCards';
import { SeriesHeader } from './SeriesHeader';

/**
 * Series index view
 * Server Component
 * @returns Category sidebar next to the header and series cards
 */
export function ParentViewComponent() {
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-6 pt-16 pb-24">
      <CategorySidebar>
        <SeriesHeader />
        <SeriesCards />
      </CategorySidebar>
    </div>
  );
}

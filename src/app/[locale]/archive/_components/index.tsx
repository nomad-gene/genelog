import { CategorySidebar } from '@/components/category/CategorySidebar';
import { ArchiveHeader } from './ArchiveHeader';
import { ArchiveYears } from './ArchiveYears';

/**
 * Archive view
 * Server Component
 * @returns Category sidebar next to the header and the posts grouped by year
 */
export function ParentViewComponent() {
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-6 pt-16 pb-24">
      <CategorySidebar>
        <ArchiveHeader />
        <ArchiveYears />
      </CategorySidebar>
    </div>
  );
}

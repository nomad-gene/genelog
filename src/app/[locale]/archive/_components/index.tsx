import { ArchiveHeader } from './ArchiveHeader';
import { ArchiveYears } from './ArchiveYears';

/**
 * Archive view
 * Server Component
 * @returns Header and the posts grouped by year
 */
export function ParentViewComponent() {
  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-6 pt-16 pb-24">
      <ArchiveHeader />
      <ArchiveYears />
    </div>
  );
}

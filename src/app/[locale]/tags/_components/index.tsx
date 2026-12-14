import { TagsCloud } from './TagsCloud';
import { TagsHeader } from './TagsHeader';

/**
 * All tags view
 * Server Component
 * @returns Header and the tag list
 */
export function ParentViewComponent() {
  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-6 pt-16 pb-24">
      <TagsHeader />
      <TagsCloud />
    </div>
  );
}

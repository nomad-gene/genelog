import { TagHeader } from './TagHeader';
import { TagList } from './TagList';

type ParentViewComponentProps = {
  tag: string;
};

/**
 * Tag view
 * Server Component
 * @returns Header and posts with the tag
 */
export function ParentViewComponent({ tag }: ParentViewComponentProps) {
  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-6 pt-16 pb-24">
      <TagHeader tag={tag} />
      <TagList tag={tag} />
    </div>
  );
}

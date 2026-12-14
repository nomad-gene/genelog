import { SeriesDetailHeader } from './SeriesDetailHeader';
import { SeriesDetailList } from './SeriesDetailList';

type ParentViewComponentProps = {
  slug: string;
};

/**
 * Series detail view
 * Server Component
 * @returns Header and the parts in order
 */
export function ParentViewComponent({ slug }: ParentViewComponentProps) {
  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-6 pt-16 pb-24">
      <SeriesDetailHeader slug={slug} />
      <SeriesDetailList slug={slug} />
    </div>
  );
}

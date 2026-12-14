import { SeriesCards } from './SeriesCards';
import { SeriesHeader } from './SeriesHeader';

/**
 * Series index view
 * Server Component
 * @returns Header and series cards
 */
export function ParentViewComponent() {
  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-6 pt-16 pb-24">
      <SeriesHeader />
      <SeriesCards />
    </div>
  );
}

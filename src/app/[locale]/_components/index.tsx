import { CategorySidebar } from '@/components/category/CategorySidebar';
import { HomeHero } from './HomeHero';
import { HomeLatest } from './HomeLatest';
import { HomePicks } from './HomePicks';
import { HomeSeries } from './HomeSeries';

/**
 * Home page view
 * Server Component
 * @returns Full-width hero, then the category sidebar next to latest posts, picks and series
 */
export function ParentViewComponent() {
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-6 pt-20 pb-24">
      <HomeHero />
      <div className="mt-20 border-t border-line pt-10">
        <CategorySidebar>
          <HomeLatest />
          <HomePicks />
          <HomeSeries />
        </CategorySidebar>
      </div>
    </div>
  );
}

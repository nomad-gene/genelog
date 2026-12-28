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
    <div className="mx-auto w-full max-w-6xl flex-1 px-[23px] pt-7 pb-16 md:px-6 md:pt-14 lg:pt-20 lg:pb-24">
      <HomeHero />
      <div className="mt-7 border-line md:mt-14 md:border-t md:pt-8 lg:mt-20 lg:pt-10">
        <CategorySidebar mobileBlock={false}>
          <HomeLatest />
          <HomePicks />
          <HomeSeries />
        </CategorySidebar>
      </div>
    </div>
  );
}

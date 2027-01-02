import { CategorySidebar } from '@/components/category/CategorySidebar';
import { CatBox, CatCushion, CatTower, YarnBall } from './CatScenery';
import { HomeHero } from './HomeHero';
import { HomeLatest } from './HomeLatest';
import { HomePicks } from './HomePicks';
import { HomeSeries } from './HomeSeries';
import { WalkingCats } from './WalkingCats';

/**
 * Home page view
 * Server Component
 * @returns Full-width hero, then the category sidebar next to latest posts, picks and series
 */
export function ParentViewComponent() {
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-6 pt-7 pb-16 md:pt-12 lg:pt-16 lg:pb-24">
      <HomeHero />
      <div className="flex h-[52px] items-end border-b border-line lg:h-16">
        <WalkingCats count={3}>
          <CatTower className="right-[6%]" />
          <CatBox className="left-[8%]" />
          <YarnBall className="left-[42%]" />
          <CatCushion className="left-1/2" />
        </WalkingCats>
      </div>
      <div className="pt-6 md:pt-8 lg:pt-10">
        <CategorySidebar mobileBlock={false}>
          <HomeLatest />
          <HomePicks />
          <HomeSeries />
        </CategorySidebar>
      </div>
    </div>
  );
}

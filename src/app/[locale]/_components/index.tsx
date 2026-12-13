import { HomeHero } from './HomeHero';
import { HomeLatest } from './HomeLatest';
import { HomePicks } from './HomePicks';
import { HomeRecent } from './HomeRecent';
import { HomeSeries } from './HomeSeries';
import { HomeTicker } from './HomeTicker';

/**
 * Home page view
 * Server Component
 * @returns Whole home page
 */
export function ParentViewComponent() {
  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-6 py-24">
      <HomeHero />
      <HomeTicker />
      <HomeLatest />
      <HomePicks />
      <HomeRecent />
      <HomeSeries />
    </div>
  );
}

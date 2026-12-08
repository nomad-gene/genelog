import { HomeHero } from './HomeHero';
import { HomeRecent } from './HomeRecent';
import { HomeTicker } from './HomeTicker';

export function ParentViewComponent() {
  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-6 py-24">
      <HomeHero />
      <HomeTicker />
      <HomeRecent />
    </div>
  );
}

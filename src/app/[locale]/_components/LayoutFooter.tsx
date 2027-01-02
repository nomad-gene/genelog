import { PATH } from '@/lib/paths';
import { SITE_CONFIG } from '@/lib/site';
import { CatBox, FoodBowl } from './CatScenery';
import { WalkingCats } from './WalkingCats';

/**
 * Site footer
 * Server Component
 * @returns Footer
 */
export function LayoutFooter() {
  return (
    <footer className="relative border-t border-line">
      <div className="absolute inset-x-0 bottom-full mx-auto w-full max-w-6xl px-6">
        <WalkingCats count={2} colorOffset={3}>
          <CatBox className="left-[12%]" />
          <FoodBowl className="right-[20%]" />
        </WalkingCats>
      </div>
      <div className="mx-auto flex w-full max-w-6xl flex-wrap justify-between gap-2 px-6 py-8 font-mono text-[13px] text-muted">
        <span>
          © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.name} — log what you build.
        </span>
        {/* Plain <a>: the feed has no locale prefix */}
        <a href={PATH.feed} className="transition-colors hover:text-accent">
          rss
        </a>
      </div>
    </footer>
  );
}

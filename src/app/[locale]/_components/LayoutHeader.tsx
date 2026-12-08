import { LayoutGithubLink } from './LayoutGithubLink';
import { LayoutLocaleSwitcher } from './LayoutLocaleSwitcher';
import { LayoutLogo } from './LayoutLogo';
import { LayoutNav } from './LayoutNav';
import { LayoutSettingsPanel } from './LayoutSettingsPanel';

/**
 * Site header
 * Server Component
 * @returns Header
 */
export function LayoutHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-background/70 backdrop-blur-lg">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-6">
        <LayoutLogo />
        <div className="flex items-center gap-3">
          <LayoutNav />
          <span
            aria-hidden="true"
            className="hidden h-5 w-px bg-line md:block"
          />
          <div className="flex items-center gap-1.5">
            <LayoutLocaleSwitcher />
            <LayoutSettingsPanel />
            <LayoutGithubLink />
          </div>
        </div>
      </div>
    </header>
  );
}

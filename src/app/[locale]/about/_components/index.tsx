import { AboutLinks } from './AboutLinks';
import { AboutProfile } from './AboutProfile';
import { AboutStack } from './AboutStack';

/**
 * About view
 * Server Component
 * @returns Profile, stack and links
 */
export function ParentViewComponent() {
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-6 pt-16 pb-24">
      <AboutProfile />
      <AboutStack />
      <AboutLinks />
    </div>
  );
}

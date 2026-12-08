import { Link } from '@/i18n/navigation';
import { PATH } from '@/lib/paths';
import { SITE_CONFIG } from '@/lib/site';

/**
 * Site logo
 * Server Component
 * @returns Logo link
 */
export function LayoutLogo() {
  return (
    <Link
      href={PATH.home}
      className="group flex items-center gap-2.5 text-lg font-bold tracking-tight"
    >
      <span
        aria-hidden="true"
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-accent font-mono text-sm text-white transition-transform duration-300 group-hover:-rotate-12"
      >
        g
      </span>
      {SITE_CONFIG.name}
    </Link>
  );
}

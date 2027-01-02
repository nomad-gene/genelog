import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { useHome } from '../_hooks/useHome';

/**
 * Home blog index
 * Server Component
 * @returns A note beside the photo, or inline links on small screens
 */
export function HomeHeroIndex() {
  const t = useTranslations('Home');
  const { indexLinks } = useHome();

  return (
    <nav
      aria-label={t('blogIndex')}
      className="relative flex gap-x-3 font-mono text-xs sm:gap-x-5 sm:text-[13px] lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:mt-5 lg:block lg:w-60 lg:-rotate-3 lg:rounded-sm lg:border lg:border-line lg:bg-card lg:py-5 lg:pr-12 lg:pl-6 lg:shadow-[0_6px_18px_-6px_#17294b20,0_2px_3px_#17294b08]"
    >
      <span
        aria-hidden="true"
        className="mb-2 hidden items-center gap-2 text-[12px] text-muted lg:flex"
      >
        <svg viewBox="0 0 14 18" className="h-3.5 fill-accent">
          <path d="M1 1h12v16l-6-4-6 4z" />
        </svg>
        Index
      </span>
      {indexLinks.map(({ href, label, count }) => (
        <Link
          key={href}
          href={href}
          className="group flex min-h-11 items-center gap-1 transition-colors hover:text-accent focus-visible:text-accent lg:min-h-9 lg:gap-3 lg:text-sm"
        >
          {label}
          <span
            aria-hidden="true"
            className="hidden flex-1 border-b border-dotted border-muted/50 group-hover:border-accent lg:block"
          />
          <span className="text-accent tabular-nums">
            {String(count).padStart(2, '0')}
          </span>
        </Link>
      ))}
    </nav>
  );
}

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { usePosts } from '../_hooks/usePosts';

type PostsPaginationProps = {
  page: number;
};

const ITEM =
  'grid h-9 min-w-9 place-items-center rounded-lg px-2.5 font-mono text-sm transition-colors';

/**
 * Page number navigation
 * Server Component
 * @returns Prev / page numbers / next links; "3 / 10" on small screens (hidden when there is one page)
 */
export function PostsPagination({ page }: PostsPaginationProps) {
  const t = useTranslations('Posts');
  const { totalPages, pageLinks, prevHref, nextHref } = usePosts(page);
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label={t('pagination')}
      className="mt-12 flex flex-wrap items-center justify-center gap-1"
    >
      {prevHref ? (
        <Link
          href={prevHref}
          className={`${ITEM} text-muted hover:bg-soft hover:text-foreground`}
        >
          ← <span className="max-sm:sr-only">&nbsp;{t('prev')}</span>
        </Link>
      ) : (
        <span aria-hidden="true" className={`${ITEM} text-muted/40`}>
          ← <span className="max-sm:sr-only">&nbsp;{t('prev')}</span>
        </span>
      )}

      {/* Small screens: compact "3 / 10" so the row never overflows */}
      <span className="px-3 font-mono text-sm text-muted sm:hidden">
        <span className="font-semibold text-foreground">{page}</span> /{' '}
        {totalPages}
      </span>

      <div className="flex items-center gap-1 max-sm:hidden">
        {pageLinks.map((link) =>
          link.type === 'gap' ? (
            <span
              key={link.key}
              aria-hidden="true"
              className={`${ITEM} text-muted`}
            >
              …
            </span>
          ) : (
            <Link
              key={link.page}
              href={link.href}
              aria-current={link.current ? 'page' : undefined}
              className={`${ITEM} ${
                link.current
                  ? 'bg-accent font-semibold text-background'
                  : 'text-muted hover:bg-soft hover:text-foreground'
              }`}
            >
              {link.page}
            </Link>
          ),
        )}
      </div>

      {nextHref ? (
        <Link
          href={nextHref}
          className={`${ITEM} text-muted hover:bg-soft hover:text-foreground`}
        >
          <span className="max-sm:sr-only">{t('next')}&nbsp;</span> →
        </Link>
      ) : (
        <span aria-hidden="true" className={`${ITEM} text-muted/40`}>
          <span className="max-sm:sr-only">{t('next')}&nbsp;</span> →
        </span>
      )}
    </nav>
  );
}

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { useSeries } from '../_hooks/useSeries';

/**
 * Series cards
 * Server Component
 * @returns One card per series with its first parts listed
 */
export function SeriesCards() {
  const t = useTranslations();
  const { series } = useSeries();

  if (series.length === 0) {
    return <p className="mt-10 font-mono text-sm text-muted">No series yet.</p>;
  }

  return (
    <div className="mt-10 grid gap-4 sm:grid-cols-2">
      {series.map((item) => (
        <div
          key={item.slug}
          className="flex flex-col rounded-2xl border border-line bg-card p-6"
        >
          <span className="font-mono text-xs text-muted">
            {t('Common.parts', { count: item.count })} · {item.started} ~{' '}
            {item.updated}
          </span>
          <Link
            href={item.href}
            className="mt-2 text-[20px] leading-[1.4] font-bold tracking-[-0.03em] transition-colors hover:text-accent"
          >
            {item.name} →
          </Link>
          <ol className="mt-4 space-y-1.5 border-t border-line pt-4 text-[14.5px] text-muted">
            {item.preview.map(({ title, url }, index) => (
              <li key={url} className="flex gap-3">
                <span className="w-4 shrink-0 text-right font-mono text-xs leading-[1.6]">
                  {index + 1}
                </span>
                <Link
                  href={url}
                  className="line-clamp-2 transition-colors hover:text-accent"
                >
                  {title}
                </Link>
              </li>
            ))}
            {item.more > 0 ? (
              <li className="pl-7 font-mono text-xs">
                <Link
                  href={item.href}
                  className="transition-colors hover:text-accent"
                >
                  {t('Series.more', { count: item.more })}
                </Link>
              </li>
            ) : null}
          </ol>
        </div>
      ))}
    </div>
  );
}

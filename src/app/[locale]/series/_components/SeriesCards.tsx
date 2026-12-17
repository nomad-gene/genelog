import { useTranslations } from 'next-intl';
import { Tilt } from '@/components/Tilt';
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
    <div className="mt-10 grid animate-rise gap-4 [animation-delay:120ms] sm:grid-cols-2">
      {series.map((item) => (
        <Tilt key={item.slug}>
          <Link
            href={item.href}
            className="group flex h-full flex-col rounded-2xl border border-line bg-card p-6 transition-all duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_16px_40px_-20px_rgba(0,0,0,0.35)]"
          >
            <span className="font-mono text-xs text-muted">
              {t('Common.parts', { count: item.count })} · {item.started} ~{' '}
              {item.updated}
            </span>
            <span className="mt-2 text-[20px] leading-[1.4] font-bold tracking-[-0.03em] group-hover:text-accent">
              {item.name}
            </span>
            <ol className="mt-4 space-y-1.5 border-t border-line pt-4 text-[14.5px] text-muted">
              {item.preview.map((title, index) => (
                <li key={title} className="flex gap-3">
                  <span className="w-4 shrink-0 text-right font-mono text-xs leading-[1.6]">
                    {index + 1}
                  </span>
                  <span className="line-clamp-1">{title}</span>
                </li>
              ))}
              {item.more > 0 ? (
                <li className="pl-7 font-mono text-xs">
                  {t('Series.more', { count: item.more })}
                </li>
              ) : null}
            </ol>
          </Link>
        </Tilt>
      ))}
    </div>
  );
}

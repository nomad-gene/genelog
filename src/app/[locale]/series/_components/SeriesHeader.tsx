import { useTranslations } from 'next-intl';
import { useSeries } from '../_hooks/useSeries';

/**
 * Series index header
 * Server Component
 * @returns Title with the series count
 */
export function SeriesHeader() {
  const t = useTranslations('Series');
  const { series } = useSeries();

  return (
    <header className="animate-rise">
      <p className="font-mono text-xs tracking-wide text-muted uppercase">
        All series
      </p>
      <h1 className="mt-3 text-[34px] font-bold tracking-[-0.03em] sm:text-[42px]">
        Series
      </h1>
      <p className="mt-3 font-mono text-sm text-muted">
        {t('count', { count: series.length })}
      </p>
    </header>
  );
}

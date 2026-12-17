import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { useSeriesDetail } from '../_hooks/useSeriesDetail';

type SeriesDetailHeaderProps = {
  slug: string;
};

/**
 * Series detail header
 * Server Component
 * @returns Series name, part count and date range
 */
export function SeriesDetailHeader({ slug }: SeriesDetailHeaderProps) {
  const t = useTranslations('Common');
  const { series, started, allSeriesHref } = useSeriesDetail(slug);

  return (
    <header className="animate-rise">
      <Link
        href={allSeriesHref}
        className="font-mono text-xs tracking-wide text-muted uppercase transition-colors hover:text-accent"
      >
        ← All series
      </Link>
      <h1 className="mt-3 text-[34px] font-bold tracking-[-0.03em] text-balance sm:text-[42px]">
        {series.name}
      </h1>
      <p className="mt-3 font-mono text-sm text-muted">
        {t('parts', { count: series.count })} · {started} ~ {series.updated}
      </p>
    </header>
  );
}

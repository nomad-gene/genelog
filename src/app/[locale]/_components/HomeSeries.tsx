import { useTranslations } from 'next-intl';
import { SectionHeading } from '@/components/SectionHeading';
import { Tilt } from '@/components/Tilt';
import { Link } from '@/i18n/navigation';
import { PATH } from '@/lib/paths';
import { useHome } from '../_hooks/useHome';

/**
 * Home series cards
 * Server Component
 * @returns Series cards with post count and a link to the series
 */
export function HomeSeries() {
  const t = useTranslations('Common');
  const { series } = useHome();
  if (series.length === 0) return null;

  return (
    <section className="mt-18">
      <SectionHeading
        title="Series"
        link={{ href: PATH.series, label: 'all series →' }}
      />
      <div className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(12.5rem,1fr))] gap-4">
        {series.map((item) => (
          <Tilt key={item.slug}>
            <Link
              href={item.href}
              className="group flex h-full flex-col gap-3 rounded-xl bg-soft p-5"
            >
              <span className="font-mono text-xs text-muted">
                {t('parts', { count: item.count })} · {item.updated}
              </span>
              <span className="flex-1 text-[17px] leading-[1.45] font-semibold tracking-[-0.02em] transition-colors group-hover:text-accent group-focus-visible:text-accent">
                {item.name}
              </span>
              <span
                aria-hidden="true"
                className="self-end font-mono text-accent"
              >
                →
              </span>
            </Link>
          </Tilt>
        ))}
      </div>
    </section>
  );
}

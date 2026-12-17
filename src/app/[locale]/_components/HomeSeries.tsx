import { useTranslations } from 'next-intl';
import { SectionHeading } from '@/components/SectionHeading';
import { Tilt } from '@/components/Tilt';
import { Link } from '@/i18n/navigation';
import { PATH } from '@/lib/paths';
import { useHome } from '../_hooks/useHome';

/**
 * Home series cards
 * Server Component
 * @returns Series cards with post count and a length bar
 */
export function HomeSeries() {
  const t = useTranslations('Common');
  const { series } = useHome();
  if (series.length === 0) return null;

  return (
    <section className="mt-18 animate-rise [animation-delay:850ms]">
      <SectionHeading
        title="Series"
        link={{ href: PATH.series, label: 'all series →' }}
      />
      <div className="mt-5 grid grid-cols-[repeat(auto-fill,minmax(12.5rem,1fr))] gap-4">
        {series.map((item) => (
          <Tilt key={item.slug}>
            <Link
              href={item.href}
              className="group flex h-full min-h-37.5 flex-col gap-3 rounded-xl bg-soft p-5 transition-all duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-1 hover:shadow-[0_16px_40px_-20px_rgba(0,0,0,0.35)]"
            >
              <span className="font-mono text-xs text-muted">
                {t('parts', { count: item.count })} · {item.updated}
              </span>
              <span className="flex-1 text-[17px] leading-[1.45] font-semibold tracking-[-0.02em] group-hover:text-accent">
                {item.name}
              </span>
              <span
                aria-hidden="true"
                className="h-[3px] overflow-hidden rounded-full bg-line"
              >
                <span
                  className="block h-full bg-accent transition-[width] duration-500"
                  style={{ width: `${item.percent}%` }}
                />
              </span>
            </Link>
          </Tilt>
        ))}
      </div>
    </section>
  );
}

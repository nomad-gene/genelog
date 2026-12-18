import { useTranslations } from 'next-intl';
import { PostLangBadge } from '@/components/post/PostLangBadge';
import { SectionHeading } from '@/components/SectionHeading';
import { Tilt } from '@/components/Tilt';
import { Link } from '@/i18n/navigation';
import { useHome } from '../_hooks/useHome';

/**
 * Home picks
 * Server Component
 * @returns Numbered cards for hand-picked posts
 */
export function HomePicks() {
  const t = useTranslations('Home');
  const { picks } = useHome();
  if (picks.length === 0) return null;

  return (
    <section className="mt-18 animate-rise [animation-delay:650ms]">
      <SectionHeading title="Picks" hint={t('picksHint')} />
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {picks.map((pick) => (
          <Tilt key={pick.url}>
            <Link
              href={pick.url}
              className="group flex h-full flex-col gap-2.5 rounded-xl border border-line p-5 transition-all duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_16px_40px_-20px_rgba(0,0,0,0.35)]"
            >
              <span className="font-mono text-[28px] font-medium text-accent">
                {pick.no}
              </span>
              <span className="flex-1 leading-normal font-semibold tracking-[-0.02em] group-hover:text-accent">
                {pick.title}
              </span>
              <span className="flex items-center justify-between gap-2 font-mono text-xs text-muted">
                {pick.category}
                <PostLangBadge lang={pick.lang} />
              </span>
            </Link>
          </Tilt>
        ))}
      </div>
    </section>
  );
}

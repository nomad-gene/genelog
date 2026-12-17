import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { PostLangBadge } from '@/components/post/PostLangBadge';
import { SectionHeading } from '@/components/SectionHeading';
import { Tilt } from '@/components/Tilt';
import { usePostLang } from '@/hooks/usePostLang';
import { Link } from '@/i18n/navigation';
import { useHome } from '../_hooks/useHome';

/**
 * Home latest post card
 * Server Component
 * @returns Big card for the newest post
 */
export function HomeLatest() {
  const t = useTranslations('Common');
  const { latest, latestLabel } = useHome();
  const { langAttr } = usePostLang(latest?.lang ?? 'ko');
  if (!latest) return null;

  return (
    <section className="mt-18 animate-rise [animation-delay:550ms]">
      <SectionHeading title="Latest" hint="just published" />
      <Tilt className="mt-5">
        <Link
          href={latest.url}
          className="group grid gap-8 rounded-2xl border border-line bg-card p-6 transition-all duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-1 hover:shadow-[0_16px_40px_-20px_rgba(0,0,0,0.35)] md:grid-cols-2"
        >
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line">
            {latest.thumbnail ? (
              <Image
                src={latest.thumbnail}
                alt=""
                fill
                sizes="(min-width: 768px) 440px, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            ) : (
              // No thumbnail: striped placeholder with the category
              <div className="grid size-full place-items-center bg-[repeating-linear-gradient(135deg,var(--soft)_0_10px,var(--background)_10px_20px)] font-mono text-xs text-muted">
                {latest.category}
              </div>
            )}
          </div>
          <div className="flex flex-col justify-center">
            <span className="font-mono text-xs text-accent">{latestLabel}</span>
            <h3
              lang={langAttr}
              className="mt-2.5 text-[22px] leading-[1.4] font-bold tracking-[-0.03em] text-balance group-hover:text-accent sm:text-[26px]"
            >
              {latest.title}
            </h3>
            <p
              lang={langAttr}
              className="mt-3 text-[15px] leading-[1.7] text-muted"
            >
              {latest.description}
            </p>
            <div className="mt-4.5 flex flex-wrap gap-x-3.5 gap-y-1 font-mono text-xs text-muted">
              <time dateTime={latest.date}>{latest.date}</time>
              <span>{t('minutes', { minutes: latest.readingMinutes })}</span>
              {latest.tags.map((tag) => (
                <span key={tag}>#{tag}</span>
              ))}
              <PostLangBadge lang={latest.lang} />
            </div>
          </div>
        </Link>
      </Tilt>
    </section>
  );
}

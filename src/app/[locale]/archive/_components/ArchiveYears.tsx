import { useTranslations } from 'next-intl';
import { PostLangBadge } from '@/components/post/PostLangBadge';
import { Link } from '@/i18n/navigation';
import { useArchive } from '../_hooks/useArchive';

/**
 * Archive year groups
 * Server Component
 * @returns Post titles and dates grouped by year
 */
export function ArchiveYears() {
  const t = useTranslations('Common');
  const { years } = useArchive();

  if (years.length === 0) {
    return <p className="mt-10 font-mono text-sm text-muted">{t('empty')}</p>;
  }

  return (
    <div className="mt-10 animate-rise [animation-delay:120ms]">
      {years.map(({ year, posts }) => (
        <section
          key={year}
          aria-labelledby={`archive-${year}`}
          className="border-t border-line py-8 sm:grid sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6"
        >
          <h2
            id={`archive-${year}`}
            className="flex items-baseline gap-2 sm:sticky sm:top-24 sm:self-start"
          >
            <span className="font-mono text-[26px] leading-none font-medium tracking-[-0.02em]">
              {year}
            </span>
            <span className="font-mono text-xs text-muted">
              {t('postCount', { count: posts.length })}
            </span>
          </h2>
          <ul className="mt-4 sm:mt-0">
            {posts.map((post) => (
              <li key={post.url}>
                <Link
                  href={post.url}
                  className="group -mx-3 flex items-baseline gap-4 rounded-lg px-3 py-2.5 transition-colors hover:bg-soft/60"
                >
                  <time
                    dateTime={post.date}
                    className="shrink-0 font-mono text-[13px] text-muted"
                  >
                    {post.day}
                  </time>
                  <span className="min-w-0 text-[16px] leading-[1.55] font-medium tracking-[-0.01em] group-hover:text-accent">
                    {post.title}
                  </span>
                  <PostLangBadge lang={post.lang} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

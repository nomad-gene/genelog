import { useTranslations } from 'next-intl';
import { Fragment } from 'react';
import { usePostLang } from '@/hooks/usePostLang';
import { Link } from '@/i18n/navigation';
import { usePost } from '../_hooks/usePost';

type PostHeaderProps = {
  year: string;
  slug: string[];
};

/**
 * Post header
 * Server Component
 * @returns Category path, title, description, date, reading time, tags and the untranslated notice
 */
export function PostHeader({ year, slug }: PostHeaderProps) {
  const t = useTranslations('Post');
  const { post, categoryCrumbs, tagHref, originalOnly } = usePost(year, slug);
  const { langAttr } = usePostLang(post.lang);

  return (
    <header className="max-w-[46rem] animate-rise">
      <nav
        aria-label="Category"
        className="flex flex-wrap items-center font-mono text-[13px] text-muted"
      >
        <span aria-hidden="true">~/</span>
        {categoryCrumbs.map((crumb, index) => (
          <Fragment key={crumb.href}>
            {index > 0 ? <span aria-hidden="true">/</span> : null}
            <Link
              href={crumb.href}
              title={crumb.label}
              className={
                index === categoryCrumbs.length - 1
                  ? 'text-accent transition-opacity hover:opacity-75'
                  : 'transition-colors hover:text-accent'
              }
            >
              {crumb.slug}
            </Link>
          </Fragment>
        ))}
      </nav>

      <h1
        lang={langAttr}
        className="mt-3 text-[clamp(27px,8vw,32px)] leading-[1.3] font-bold tracking-[-0.035em] text-balance sm:text-[42px]"
      >
        {post.title}
      </h1>
      <p
        lang={langAttr}
        className="mt-3 text-base leading-[1.7] text-pretty text-muted sm:text-lg"
      >
        {post.description}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[13px] text-muted sm:pb-1">
        <time dateTime={post.date}>{post.date}</time>
        <span aria-hidden="true">·</span>
        <span>{t('readingTime', { minutes: post.readingMinutes })}</span>
        {post.tags.length > 0 ? (
          <ul className="flex flex-wrap gap-1.5 sm:ml-auto">
            {post.tags.map((tag) => (
              <li key={tag}>
                <Link
                  href={tagHref(tag)}
                  className="rounded-md bg-soft px-2 py-0.5 text-xs transition-colors hover:bg-accent/10 hover:text-accent"
                >
                  #{tag}
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {originalOnly ? (
        <p
          role="note"
          className="mt-6 flex items-center gap-2.5 rounded-xl border border-dashed border-line px-5 py-3.5 text-sm text-muted"
        >
          <span
            aria-hidden="true"
            className="rounded-md border border-line px-1.5 py-0.5 font-mono text-[11px] leading-none"
          >
            KO
          </span>
          {t('originalOnly')}
        </p>
      ) : null}
    </header>
  );
}

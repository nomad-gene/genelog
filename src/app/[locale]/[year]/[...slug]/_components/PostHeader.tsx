import { useTranslations } from 'next-intl';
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
 * @returns Category path, title, description, date, reading time and tags
 */
export function PostHeader({ year, slug }: PostHeaderProps) {
  const t = useTranslations('Post');
  const { post, categoryHref, subcategoryHref, tagHref } = usePost(year, slug);
  const { langAttr } = usePostLang(post.lang);

  return (
    <header className="max-w-[46rem] animate-rise">
      <nav
        aria-label="Category"
        className="flex items-center gap-2 text-[13px] font-medium text-muted"
      >
        <Link
          href={categoryHref}
          className="transition-colors hover:text-accent"
        >
          {post.categoryLabel}
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          href={subcategoryHref}
          className="text-accent transition-opacity hover:opacity-75"
        >
          {post.subcategoryLabel}
        </Link>
      </nav>

      <h1
        lang={langAttr}
        className="mt-4 text-[34px] leading-[1.3] font-bold tracking-[-0.035em] text-balance sm:text-[42px]"
      >
        {post.title}
      </h1>
      <p lang={langAttr} className="mt-4 text-lg leading-[1.7] text-muted">
        {post.description}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-line pb-8 font-mono text-[13px] text-muted">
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
    </header>
  );
}

import { useTranslations } from 'next-intl';
import { usePostLang } from '@/hooks/usePostLang';
import { Link } from '@/i18n/navigation';
import type { PostMeta } from '@/lib/posts';
import { PostLangBadge } from './PostLangBadge';

type PostRowProps = {
  post: PostMeta;
};

/**
 * Post list row
 * Server Component
 * @returns Link to the post detail
 */
export function PostRow({ post }: PostRowProps) {
  const t = useTranslations('Common');
  const { langAttr } = usePostLang(post.lang);

  return (
    <Link
      href={post.url}
      className="group -mx-3 grid grid-cols-[6.5rem_minmax(0,1fr)_1.5rem] gap-5 rounded-xl border-b border-line px-3 py-6 transition-colors hover:bg-soft/60 max-sm:grid-cols-1 max-sm:gap-2"
    >
      <time
        dateTime={post.date}
        className="pt-1 font-mono text-[13px] text-muted"
      >
        {post.date}
      </time>
      <div>
        <h3
          lang={langAttr}
          className="text-[19px] leading-[1.45] font-semibold tracking-[-0.02em]"
        >
          {post.title}
        </h3>
        <p
          lang={langAttr}
          className="mt-1.5 text-[15px] leading-[1.7] text-muted"
        >
          {post.description}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-xs">
          <span className="rounded-md bg-accent/10 px-2 py-0.5 text-accent">
            {post.categoryLabel} / {post.subcategoryLabel}
          </span>
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-soft px-2 py-0.5 text-muted"
            >
              {tag}
            </span>
          ))}
          <span className="py-0.5 text-muted">
            · {t('minutes', { minutes: post.readingMinutes })}
          </span>
          <PostLangBadge lang={post.lang} />
        </div>
      </div>
      <span
        aria-hidden="true"
        className="-translate-x-2 pt-0.5 text-lg text-accent opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 max-sm:hidden"
      >
        →
      </span>
    </Link>
  );
}

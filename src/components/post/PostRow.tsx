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
 * @returns Link to the post: category path, title, description, then date, reading time and tags
 */
export function PostRow({ post }: PostRowProps) {
  const t = useTranslations('Common');
  const { langAttr } = usePostLang(post.lang);

  return (
    <Link
      href={post.url}
      className="group -mx-3 block rounded-xl border-b border-line/70 px-3 py-4 transition-colors hover:bg-soft/60 md:py-6"
    >
      <p
        title={post.categoryLabels.join(' / ')}
        className="font-mono text-xs text-accent"
      >
        {post.category.join('/')}
      </p>
      <h3
        lang={langAttr}
        className="mt-2 text-[18px] leading-[1.45] font-semibold tracking-[-0.02em] transition-colors group-hover:text-accent md:text-[19px]"
      >
        {post.title}
      </h3>
      <p
        lang={langAttr}
        className="mt-1.5 text-[15px] leading-[1.7] text-pretty text-muted"
      >
        {post.description}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
        <time dateTime={post.date}>{post.date}</time>
        <span aria-hidden="true">·</span>
        <span>{t('minutes', { minutes: post.readingMinutes })}</span>
        {post.tags.map((tag) => (
          <span key={tag}>#{tag}</span>
        ))}
        <PostLangBadge lang={post.lang} />
      </div>
    </Link>
  );
}

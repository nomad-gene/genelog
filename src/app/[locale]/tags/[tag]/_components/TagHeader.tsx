import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { useTag } from '../_hooks/useTag';

type TagHeaderProps = {
  tag: string;
};

/**
 * Tag page header
 * Server Component
 * @returns Tag name, post count and a link to all tags
 */
export function TagHeader({ tag: tagParam }: TagHeaderProps) {
  const t = useTranslations('Common');
  const { tag, posts, allTagsHref } = useTag(tagParam);

  return (
    <header className="animate-rise">
      <Link
        href={allTagsHref}
        className="font-mono text-xs tracking-wide text-muted uppercase transition-colors hover:text-accent"
      >
        ← All tags
      </Link>
      <h1 className="mt-3 text-[34px] font-bold tracking-[-0.03em] break-all sm:text-[42px]">
        <span className="text-accent">#</span>
        {tag}
      </h1>
      <p className="mt-3 font-mono text-sm text-muted">
        {t('postCount', { count: posts.length })}
      </p>
    </header>
  );
}

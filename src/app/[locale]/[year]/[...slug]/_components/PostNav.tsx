import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { usePost } from '../_hooks/usePost';

type PostNavProps = {
  year: string;
  slug: string[];
};

/**
 * Previous / next post links
 * Server Component
 * @returns Two cards linking to the older and newer posts
 */
export function PostNav({ year, slug }: PostNavProps) {
  const t = useTranslations('Post');
  const { older, newer } = usePost(year, slug);
  if (!older && !newer) return null;

  return (
    <nav
      aria-label="Post navigation"
      className="mt-16 grid gap-3 border-t border-line pt-10 sm:grid-cols-2"
    >
      {older ? (
        <Link
          href={older.url}
          className="group rounded-xl border border-line p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40"
        >
          <span className="font-mono text-xs text-muted">{t('prevPost')}</span>
          <span className="mt-2 block font-mono text-xs text-accent">
            {older.category.join('/')}
          </span>
          <span className="mt-1 block leading-snug font-semibold group-hover:text-accent">
            {older.title}
          </span>
        </Link>
      ) : (
        <span aria-hidden="true" className="hidden sm:block" />
      )}
      {newer ? (
        <Link
          href={newer.url}
          className="group rounded-xl border border-line p-5 text-right transition-all duration-300 hover:-translate-y-1 hover:border-accent/40"
        >
          <span className="font-mono text-xs text-muted">{t('nextPost')}</span>
          <span className="mt-2 block font-mono text-xs text-accent">
            {newer.category.join('/')}
          </span>
          <span className="mt-1 block leading-snug font-semibold group-hover:text-accent">
            {newer.title}
          </span>
        </Link>
      ) : null}
    </nav>
  );
}

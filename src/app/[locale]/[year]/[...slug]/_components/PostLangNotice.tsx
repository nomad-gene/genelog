import { useTranslations } from 'next-intl';
import { usePost } from '../_hooks/usePost';

type PostLangNoticeProps = {
  year: string;
  slug: string[];
};

/**
 * Notice for a post not yet translated into the page language
 * Server Component
 * @returns "Only in Korean for now" note, or nothing when the post is translated
 */
export function PostLangNotice({ year, slug }: PostLangNoticeProps) {
  const t = useTranslations('Post');
  const { originalOnly } = usePost(year, slug);
  if (!originalOnly) return null;

  return (
    <p
      role="note"
      className="mb-10 flex animate-rise items-center gap-2.5 rounded-xl border border-dashed border-line px-5 py-3.5 text-sm text-muted"
    >
      <span
        aria-hidden="true"
        className="rounded-md border border-line px-1.5 py-0.5 font-mono text-[11px] leading-none"
      >
        KO
      </span>
      {t('originalOnly')}
    </p>
  );
}

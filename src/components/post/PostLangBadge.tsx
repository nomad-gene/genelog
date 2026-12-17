import { usePostLang } from '@/hooks/usePostLang';
import type { Locale } from '@/i18n/routing';

type PostLangBadgeProps = {
  lang: Locale;
};

/**
 * "KO" badge for a post not yet translated into the page language
 * Server Component
 * @returns Small mono badge, or nothing when the post is in the page language
 */
export function PostLangBadge({ lang }: PostLangBadgeProps) {
  const { foreign, badge, badgeTitle } = usePostLang(lang);
  if (!foreign) return null;

  return (
    <span
      title={badgeTitle}
      className="rounded-md border border-line px-1.5 py-0.5 font-mono text-[11px] leading-none text-muted"
    >
      <span aria-hidden="true">{badge}</span>
      <span className="sr-only">{badgeTitle}</span>
    </span>
  );
}

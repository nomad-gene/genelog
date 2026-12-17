import { useLocale, useTranslations } from 'next-intl';
import type { Locale } from '@/i18n/routing';

/**
 * Language marker for a post shown in another locale
 * Server Hook
 * @returns Whether the post text differs from the page language, with the badge text and the lang attribute to set
 */
export function usePostLang(lang: Locale) {
  const locale = useLocale();
  const t = useTranslations('Common');
  const foreign = lang !== locale;

  return {
    foreign,
    badge: lang.toUpperCase(),
    badgeTitle: t('originalOnly'),
    // Screen readers switch voices when the title is in another language
    langAttr: foreign ? lang : undefined,
  };
}

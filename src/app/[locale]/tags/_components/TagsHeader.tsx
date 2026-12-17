import { useTranslations } from 'next-intl';
import { useTags } from '../_hooks/useTags';

/**
 * All tags header
 * Server Component
 * @returns Title with the tag count
 */
export function TagsHeader() {
  const t = useTranslations('Tags');
  const { tags } = useTags();

  return (
    <header className="animate-rise">
      <p className="font-mono text-xs tracking-wide text-muted uppercase">
        All tags
      </p>
      <h1 className="mt-3 text-[34px] font-bold tracking-[-0.03em] sm:text-[42px]">
        Tags
      </h1>
      <p className="mt-3 font-mono text-sm text-muted">
        {t('count', { count: tags.length })}
      </p>
    </header>
  );
}

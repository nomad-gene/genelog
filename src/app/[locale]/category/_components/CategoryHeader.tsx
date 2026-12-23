import { useTranslations } from 'next-intl';
import { PromptLine } from '@/components/PromptLine';
import { useCategory } from '../_hooks/useCategory';

type CategoryHeaderProps = {
  /** Category slugs from the URL, e.g. ['dev', 'language'] */
  path: string[];
};

/**
 * Category page header
 * Server Component
 * @returns Category title with its post count
 */
export function CategoryHeader({ path }: CategoryHeaderProps) {
  const t = useTranslations('Common');
  const { title, posts, slugPath } = useCategory(path);

  return (
    <header className="animate-rise">
      <PromptLine command={`ls category/${slugPath}`} />
      <h1 className="mt-3 text-[34px] font-bold tracking-[-0.03em] sm:text-[42px]">
        {title}
      </h1>
      <p className="mt-3 font-mono text-sm text-muted">
        {t('postCount', { count: posts.length })}
      </p>
    </header>
  );
}

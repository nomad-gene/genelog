import { useArchive } from '../_hooks/useArchive';

/**
 * Archive header
 * Server Component
 * @returns Title with the total post count
 */
export function ArchiveHeader() {
  const { total, years } = useArchive();

  return (
    <header className="animate-rise">
      <p className="font-mono text-xs tracking-wide text-muted uppercase">
        All posts by year
      </p>
      <h1 className="mt-3 text-[34px] font-bold tracking-[-0.03em] sm:text-[42px]">
        Archive
      </h1>
      <p className="mt-3 font-mono text-sm text-muted">
        {years.length}년 · {total}개의 글
      </p>
    </header>
  );
}

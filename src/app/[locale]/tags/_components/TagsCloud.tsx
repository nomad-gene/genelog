import { Link } from '@/i18n/navigation';
import { useTags } from '../_hooks/useTags';

/**
 * Tag list
 * Server Component
 * @returns Tag chips with post counts
 */
export function TagsCloud() {
  const { tags } = useTags();

  if (tags.length === 0) {
    return <p className="mt-10 font-mono text-sm text-muted">No tags yet.</p>;
  }

  return (
    <ul className="mt-10 flex animate-rise flex-wrap gap-2.5 [animation-delay:120ms]">
      {tags.map(({ tag, count, href }) => (
        <li key={tag}>
          <Link
            href={href}
            className="flex items-baseline gap-1.5 rounded-full border border-line px-4 py-2 font-mono text-sm transition-colors hover:border-accent/40 hover:bg-accent/5 hover:text-accent"
          >
            #{tag}
            <span className="text-xs text-muted">{count}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

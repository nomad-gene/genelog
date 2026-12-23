import { Link } from '@/i18n/navigation';
import { useCategory } from '../_hooks/useCategory';

type CategoryChipsProps = {
  /** Category slugs from the URL, e.g. ['dev', 'language'] */
  path: string[];
};

/**
 * Child category chips
 * Server Component
 * @returns All + child category links with counts; empty ones get a dashed border
 */
export function CategoryChips({ path }: CategoryChipsProps) {
  const { chips } = useCategory(path);

  return (
    <ul className="mt-5 flex animate-rise flex-wrap gap-2 [animation-delay:120ms]">
      {chips.map((chip) => (
        <li key={chip.key}>
          <Link
            href={chip.href}
            aria-current={chip.active ? 'page' : undefined}
            className={`flex items-baseline gap-1.5 rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
              chip.active
                ? 'border-accent bg-accent/10 font-semibold text-accent'
                : chip.count === 0
                  ? 'border-dashed border-line text-muted hover:text-foreground'
                  : 'border-line text-muted hover:border-accent/40 hover:text-foreground'
            }`}
          >
            {chip.label}
            <span className="font-mono text-xs opacity-70">{chip.count}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

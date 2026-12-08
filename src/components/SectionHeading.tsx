import { Link } from '@/i18n/navigation';

type SectionHeadingProps = {
  title: string;
  hint?: string;
  link?: { href: string; label: string };
};

/**
 * Section heading
 * Server Component
 * @returns Section heading
 */
export function SectionHeading({ title, hint, link }: SectionHeadingProps) {
  return (
    <div className="flex items-center gap-4">
      <h2 className="text-[15px] font-semibold">{title}</h2>
      <span aria-hidden="true" className="h-px flex-1 bg-line" />
      {link ? (
        <Link
          href={link.href}
          className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_1px] bg-left-bottom bg-no-repeat font-mono text-xs text-muted transition-[background-size] duration-300 hover:bg-[length:100%_1px]"
        >
          {link.label}
        </Link>
      ) : hint ? (
        <span className="font-mono text-xs text-muted">{hint}</span>
      ) : null}
    </div>
  );
}

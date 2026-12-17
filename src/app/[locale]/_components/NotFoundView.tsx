'use client';

import { Link } from '@/i18n/navigation';
import { useNotFound } from '../_hooks/useNotFound';

/**
 * 404 view
 * Client Component
 * @returns Terminal-style "no such file" message with links back
 */
export function NotFoundView() {
  const { path, links } = useNotFound();

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-6 py-24">
      <div className="animate-rise font-mono text-[13px] leading-[1.9] text-muted">
        <p className="break-all">
          ~/genelog $ <span className="text-accent">cd {path}</span>
        </p>
        <p className="break-all">cd: no such file or directory: {path}</p>
      </div>
      <p className="mt-8 animate-rise font-mono text-[88px] leading-none font-medium tracking-[-0.05em] text-accent [animation-delay:100ms] sm:text-[120px]">
        404
      </p>
      <h1 className="mt-6 animate-rise text-[26px] font-bold tracking-[-0.03em] [animation-delay:160ms] sm:text-[32px]">
        페이지를 찾을 수 없어요
      </h1>
      <p className="mt-3 animate-rise text-muted [animation-delay:200ms]">
        주소가 바뀌었거나 지워진 글일 수 있어요.
      </p>
      <ul className="mt-10 flex animate-rise flex-wrap gap-2.5 [animation-delay:260ms]">
        {links.map(({ href, label }, index) => (
          <li key={href}>
            <Link
              href={href}
              className={
                index === 0
                  ? 'block rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85'
                  : 'block rounded-full border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent/40 hover:bg-accent/5 hover:text-accent'
              }
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

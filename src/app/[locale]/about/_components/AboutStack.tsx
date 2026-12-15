import { useAbout } from '../_hooks/useAbout';

/**
 * About tech stack
 * Server Component
 * @returns Stack chips grouped by area
 */
export function AboutStack() {
  const { stack } = useAbout();

  return (
    <section
      aria-labelledby="about-stack"
      className="mt-14 animate-rise [animation-delay:120ms]"
    >
      <h2
        id="about-stack"
        className="font-mono text-xs tracking-wide text-muted uppercase"
      >
        Stack
      </h2>
      <dl className="mt-4 border-t border-line">
        {stack.map(({ group, items }) => (
          <div
            key={group}
            className="grid gap-2 border-b border-line py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6"
          >
            <dt className="font-mono text-[13px] text-muted sm:pt-1.5">
              {group}
            </dt>
            <dd className="flex flex-wrap gap-2">
              {items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-line px-3 py-1 font-mono text-[13px]"
                >
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

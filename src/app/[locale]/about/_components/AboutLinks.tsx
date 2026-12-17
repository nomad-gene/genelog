import { useAbout } from '../_hooks/useAbout';

/**
 * About outbound links
 * Server Component
 * @returns Link cards to the profile app and GitHub
 */
export function AboutLinks() {
  const { links, comingSoon } = useAbout();

  return (
    <section
      aria-labelledby="about-links"
      className="mt-14 animate-rise [animation-delay:200ms]"
    >
      <h2
        id="about-links"
        className="font-mono text-xs tracking-wide text-muted uppercase"
      >
        Links
      </h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {links.map(({ label, description, href }) => {
          const body = (
            <>
              <span className="flex items-center justify-between font-semibold">
                {label}
                <span className="font-mono text-sm text-muted">
                  {href ? '↗' : comingSoon}
                </span>
              </span>
              <span className="mt-1 block text-sm text-muted">
                {description}
              </span>
            </>
          );

          return (
            <li key={label}>
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl border border-line px-5 py-4 transition-colors hover:border-accent/40 hover:bg-accent/5 hover:text-accent"
                >
                  {body}
                </a>
              ) : (
                <div className="rounded-xl border border-dashed border-line px-5 py-4 opacity-70">
                  {body}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

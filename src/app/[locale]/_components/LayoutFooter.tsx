import { PATH } from '@/lib/paths';
import { SITE_CONFIG } from '@/lib/site';

/**
 * Site footer
 * Server Component
 * @returns Footer
 */
export function LayoutFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap justify-between gap-2 px-6 py-8 font-mono text-[13px] text-muted">
        <span>
          © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.name} — log what you build.
        </span>
        {/* Plain <a>: the feed has no locale prefix */}
        <a href={PATH.feed} className="transition-colors hover:text-accent">
          rss
        </a>
      </div>
    </footer>
  );
}

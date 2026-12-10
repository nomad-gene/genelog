'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocaleSwitcher } from '@/hooks/useLocaleSwitcher';
import { useMobileMenu } from '@/hooks/useMobileMenu';
import { useSettingsPanel } from '@/hooks/useSettingsPanel';
import { useThemeSettings } from '@/hooks/useThemeSettings';
import { Link, usePathname } from '@/i18n/navigation';
import { PATH } from '@/lib/paths';
import { SITE_CONFIG } from '@/lib/site';

/**
 * Site logo
 * Client Component
 * @returns Logo link
 */
function LayoutLogo() {
  return (
    <Link
      href={PATH.home}
      className="group flex items-center gap-2.5 text-lg font-bold tracking-tight"
    >
      <span
        aria-hidden="true"
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-accent font-mono text-sm text-white transition-transform duration-300 group-hover:-rotate-12"
      >
        g
      </span>
      {SITE_CONFIG.name}
    </Link>
  );
}

const NAV_LINKS = [
  { href: PATH.pages, label: 'Posts' },
  { href: PATH.series, label: 'Series' },
  { href: PATH.archive, label: 'Archive' },
  { href: PATH.about, label: 'About' },
];

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Main navigation
 * Client Component
 * @returns Navigation menu
 */
function LayoutNav() {
  const { open, toggle, close } = useMobileMenu();
  const pathname = usePathname();

  return (
    <>
      <nav className="hidden items-center gap-1 text-sm font-medium md:flex">
        {NAV_LINKS.map((item) => {
          const active = isActivePath(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active}
              className={
                active
                  ? 'rounded-lg bg-soft px-3 py-2 text-foreground'
                  : 'rounded-lg px-3 py-2 text-muted transition-colors hover:bg-soft hover:text-foreground'
              }
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={toggle}
        aria-label="Toggle menu"
        aria-expanded={open}
        className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line text-sm md:hidden"
      >
        {open ? '✕' : '☰'}
      </button>

      {open
        ? createPortal(
            <>
              <button
                type="button"
                aria-label="Close menu"
                onClick={close}
                className="fixed inset-0 z-40 [animation:backdrop-fade-in_0.2s_ease] bg-black/30 backdrop-blur-sm md:hidden"
              />
              <div className="fixed inset-x-0 bottom-0 z-50 [animation:sheet-slide-up_0.25s_ease-out] rounded-t-3xl border-t border-zinc-200 bg-white pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl md:hidden dark:border-zinc-800 dark:bg-zinc-950">
                <div className="flex justify-center pt-2.5 pb-1">
                  <span className="h-1 w-10 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                </div>

                <p className="px-6 pt-3 pb-2 text-xs font-medium tracking-wide text-zinc-400 uppercase dark:text-zinc-500">
                  Navigation
                </p>

                <nav className="flex flex-col px-3 pb-2">
                  {NAV_LINKS.map((item, index) => {
                    const active = isActivePath(pathname, item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={close}
                        aria-current={active}
                        className={
                          active
                            ? 'flex items-center gap-3 rounded-2xl bg-zinc-100 px-3 py-3 dark:bg-zinc-900'
                            : 'flex items-center gap-3 rounded-2xl px-3 py-3 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-900'
                        }
                      >
                        <span className="w-5 text-xs font-medium text-zinc-400 dark:text-zinc-600">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="flex-1 text-base font-semibold text-zinc-950 dark:text-zinc-50">
                          {item.label}
                        </span>
                        {active ? (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-zinc-950 dark:bg-zinc-50"
                          />
                        ) : (
                          <span
                            aria-hidden="true"
                            className="text-zinc-300 dark:text-zinc-700"
                          >
                            →
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </nav>

                <div className="border-t border-zinc-200 p-3 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={close}
                    className="w-full rounded-2xl bg-zinc-100 py-3 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800"
                  >
                    Close
                  </button>
                </div>
              </div>
            </>,
            document.body,
          )
        : null}
    </>
  );
}

const LOCALE_LABEL: Record<string, string> = {
  ko: 'KO',
  ja: 'JA',
  en: 'EN',
};

/**
 * Language switcher
 * Client Component
 * @returns Language switch button
 */
function LayoutLocaleSwitcher() {
  const { activeLocale, locales, pathname, open, toggle, close } =
    useLocaleSwitcher();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [anchor, setAnchor] = useState<{ top: number; right: number } | null>(
    null,
  );

  useEffect(() => {
    if (!open || !triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    setAnchor({
      top: rect.bottom + 8,
      right: window.innerWidth - rect.right,
    });
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={toggle}
        aria-label="Switch language"
        aria-expanded={open}
        className={
          open
            ? 'flex h-9 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-foreground font-mono text-xs font-medium text-background'
            : 'flex h-9 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line font-mono text-xs font-medium text-muted transition-colors hover:bg-soft hover:text-foreground'
        }
      >
        <span
          key={activeLocale}
          className="[animation:locale-fade-in_0.25s_ease]"
        >
          {LOCALE_LABEL[activeLocale] ?? activeLocale.toUpperCase()}
        </span>
      </button>

      {open && anchor
        ? createPortal(
            <>
              <button
                type="button"
                aria-label="Close language menu"
                onClick={close}
                className="fixed inset-0 z-40 cursor-default"
              />
              <div
                style={{ top: anchor.top, right: anchor.right }}
                className="fixed z-50 w-32 rounded-2xl border border-zinc-200 bg-white p-1.5 shadow-lg dark:border-zinc-800 dark:bg-zinc-950"
              >
                {locales.map((locale) => {
                  const active = locale === activeLocale;
                  return (
                    <Link
                      key={locale}
                      href={pathname}
                      locale={locale}
                      onClick={close}
                      aria-current={active}
                      className={
                        active
                          ? 'flex items-center rounded-xl bg-zinc-950 px-3 py-2 text-sm font-medium text-white dark:bg-zinc-50 dark:text-zinc-950'
                          : 'flex items-center rounded-xl px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900'
                      }
                    >
                      {LOCALE_LABEL[locale] ?? locale.toUpperCase()}
                    </Link>
                  );
                })}
              </div>
            </>,
            document.body,
          )
        : null}
    </>
  );
}

const THEME_OPTIONS = [
  {
    value: 'light',
    label: 'Light',
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
    ),
  },
  {
    value: 'dark',
    label: 'Dark',
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.354 15.354A9 9 0 0 1 8.646 3.646 9.003 9.003 0 1 0 20.354 15.354z" />
      </svg>
    ),
  },
  {
    value: 'system',
    label: 'System',
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="4" width="20" height="13" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
] as const;

/**
 * Settings panel
 * Client Component
 * @returns Settings button
 */
function LayoutSettingsPanel() {
  const { open, toggle, close } = useSettingsPanel();
  const { mounted, theme, setTheme } = useThemeSettings();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [anchor, setAnchor] = useState<{ top: number; right: number } | null>(
    null,
  );

  useEffect(() => {
    if (!open || !triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    setAnchor({
      top: rect.bottom + 8,
      right: window.innerWidth - rect.right,
    });
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={toggle}
        aria-label="Settings"
        aria-expanded={open}
        className={
          open
            ? 'flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-foreground text-background'
            : 'flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line text-muted transition-colors hover:bg-soft hover:text-foreground'
        }
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      </button>

      {open && anchor
        ? createPortal(
            <>
              <button
                type="button"
                aria-label="Close settings"
                onClick={close}
                className="fixed inset-0 z-40 cursor-default"
              />
              <div
                style={{ top: anchor.top, right: anchor.right }}
                className="fixed z-50 w-64 rounded-2xl border border-zinc-200 bg-white p-4 shadow-lg dark:border-zinc-800 dark:bg-zinc-950"
              >
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                    Tweaks
                  </p>
                  <button
                    type="button"
                    onClick={close}
                    aria-label="Close"
                    className="flex h-6 w-6 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
                  >
                    ✕
                  </button>
                </div>

                <p className="mb-2 text-xs font-medium tracking-wide text-zinc-400 uppercase dark:text-zinc-500">
                  Theme
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {THEME_OPTIONS.map((option) => {
                    const active = mounted && theme === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setTheme(option.value)}
                        aria-current={active}
                        className={
                          active
                            ? 'flex flex-col items-center gap-1.5 rounded-xl border border-zinc-950 bg-zinc-950 px-2 py-3 text-white dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-950'
                            : 'flex flex-col items-center gap-1.5 rounded-xl border border-zinc-200 px-2 py-3 text-zinc-500 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900'
                        }
                      >
                        {option.icon}
                        <span className="text-xs font-medium">
                          {option.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>,
            document.body,
          )
        : null}
    </>
  );
}

/**
 * GitHub link button
 * Client Component
 * @returns GitHub link button
 */
function LayoutGithubLink() {
  return (
    <a
      href={SITE_CONFIG.githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="GitHub"
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line text-muted transition-colors hover:bg-soft hover:text-foreground"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    </a>
  );
}

/**
 * Site header
 * Client Component
 * @returns Header
 */
export function LayoutHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-background/70 backdrop-blur-lg">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-6">
        <LayoutLogo />
        <div className="flex items-center gap-3">
          <LayoutNav />
          <span
            aria-hidden="true"
            className="hidden h-5 w-px bg-line md:block"
          />
          <div className="flex items-center gap-1.5">
            <LayoutLocaleSwitcher />
            <LayoutSettingsPanel />
            <LayoutGithubLink />
          </div>
        </div>
      </div>
    </header>
  );
}

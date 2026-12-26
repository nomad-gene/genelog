'use client';

import { useTranslations } from 'next-intl';
import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { useLocaleSwitcher } from '@/hooks/useLocaleSwitcher';
import { usePopover } from '@/hooks/usePopover';
import { useThemeSettings } from '@/hooks/useThemeSettings';
import { useTweaks } from '@/hooks/useTweaks';
import { Link, usePathname } from '@/i18n/navigation';
import { PATH } from '@/lib/paths';
import { SITE_CONFIG } from '@/lib/site';
import { LayoutSearch } from './LayoutSearch';

/**
 * Site logo
 * Client Component
 * @returns Logo link
 */
function LayoutLogo() {
  const dotRef = useRef<SVGCircleElement>(null);

  function orbit() {
    const dot = dotRef.current;
    if (!dot || dot.getAnimations().length > 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Finish the orbit even when the pointer leaves the logo early.
    dot.animate(
      [{ transform: 'rotate(0turn)' }, { transform: 'rotate(1turn)' }],
      { duration: 800, easing: 'ease-in-out' },
    );
  }

  return (
    <Link
      href={PATH.home}
      onMouseEnter={orbit}
      onFocus={orbit}
      className="group flex shrink-0 items-center gap-2 font-mono text-[17px] font-semibold tracking-tight"
    >
      <svg
        aria-hidden="true"
        width="24"
        height="24"
        viewBox="0 0 32 32"
        fill="none"
        className="pointer-events-none overflow-visible"
      >
        <g stroke="currentColor" strokeWidth="4.5" strokeLinecap="round">
          <circle cx="13.5" cy="12.2" r="7.9" />
          <path d="M21.4 12.2v7.6a7.9 7.9 0 0 1-13.2 5.86" />
        </g>
        <circle
          ref={dotRef}
          cx="26.4"
          cy="4.8"
          r="3.4"
          className="origin-[13.5px_16px] fill-accent"
        />
      </svg>
      <span className="max-[375px]:sr-only">
        {SITE_CONFIG.name}
        <span
          aria-hidden="true"
          className="animate-caret text-accent group-hover:animate-none"
        >
          _
        </span>
      </span>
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
 * @returns Desktop links and the mobile bottom sheet
 */
function LayoutNav() {
  const t = useTranslations('Header');
  const { open, toggle, close, triggerRef, panelRef } = usePopover();
  const pathname = usePathname();

  return (
    <>
      <nav
        aria-label={t('mainNav')}
        className="hidden items-center gap-1 text-sm font-medium md:flex"
      >
        {NAV_LINKS.map((item) => {
          const active = isActivePath(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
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
        ref={triggerRef}
        type="button"
        onClick={toggle}
        aria-label={open ? t('closeMenu') : t('openMenu')}
        aria-expanded={open}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line text-sm text-muted transition-colors hover:bg-soft hover:text-foreground md:hidden"
      >
        <span aria-hidden="true">{open ? '✕' : '☰'}</span>
      </button>

      {open
        ? createPortal(
            <>
              <button
                type="button"
                tabIndex={-1}
                aria-hidden="true"
                onClick={close}
                className="fixed inset-0 z-40 [animation:backdrop-fade-in_0.2s_ease] cursor-default bg-black/30 backdrop-blur-sm md:hidden"
              />
              <div
                ref={panelRef}
                className="fixed inset-x-0 bottom-0 z-50 [animation:sheet-slide-up_0.25s_ease-out] rounded-t-3xl border-t border-line bg-card pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl md:hidden"
              >
                <div className="flex justify-center pt-2.5 pb-1">
                  <span
                    aria-hidden="true"
                    className="h-1 w-10 rounded-full bg-line"
                  />
                </div>

                <p className="px-6 pt-3 pb-2 font-mono text-xs tracking-wide text-muted uppercase">
                  Navigation
                </p>

                <nav
                  aria-label={t('mainNav')}
                  className="flex flex-col px-3 pb-2"
                >
                  {NAV_LINKS.map((item, index) => {
                    const active = isActivePath(pathname, item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={close}
                        aria-current={active ? 'page' : undefined}
                        className={
                          active
                            ? 'flex items-center gap-3 rounded-2xl bg-soft px-3 py-3'
                            : 'flex items-center gap-3 rounded-2xl px-3 py-3 transition-colors hover:bg-soft'
                        }
                      >
                        <span className="w-5 font-mono text-xs text-muted">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="flex-1 text-base font-semibold text-foreground">
                          {item.label}
                        </span>
                        {active ? (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-accent"
                          />
                        ) : (
                          <span aria-hidden="true" className="text-muted">
                            →
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </nav>

                <div className="border-t border-line p-3">
                  <button
                    type="button"
                    onClick={close}
                    className="w-full rounded-2xl bg-soft py-3 text-sm font-medium text-muted transition-colors hover:text-foreground"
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
 * @returns Language button with its dropdown
 */
function LayoutLocaleSwitcher() {
  const {
    activeLocale,
    locales,
    pathname,
    open,
    toggle,
    close,
    triggerRef,
    panelRef,
    anchor,
  } = useLocaleSwitcher();
  const t = useTranslations('Header');

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={toggle}
        aria-label={t('switchLanguage')}
        aria-expanded={open}
        className={
          open
            ? 'flex h-9 w-10 shrink-0 items-center justify-center rounded-lg bg-foreground font-mono text-xs font-medium text-background'
            : 'flex h-9 w-10 shrink-0 items-center justify-center rounded-lg border border-line font-mono text-xs font-medium text-muted transition-colors hover:bg-soft hover:text-foreground'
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
                tabIndex={-1}
                aria-hidden="true"
                onClick={close}
                className="fixed inset-0 z-40 cursor-default"
              />
              <div
                ref={panelRef}
                style={{ top: anchor.top, right: anchor.right }}
                className="fixed z-50 w-32 rounded-2xl border border-line bg-card p-1.5 shadow-lg"
              >
                {locales.map((locale) => {
                  const active = locale === activeLocale;
                  return (
                    <Link
                      key={locale}
                      href={pathname}
                      locale={locale}
                      onClick={close}
                      aria-current={active ? 'true' : undefined}
                      className={
                        active
                          ? 'flex items-center rounded-xl bg-foreground px-3 py-2 font-mono text-sm font-medium text-background'
                          : 'flex items-center rounded-xl px-3 py-2 font-mono text-sm font-medium text-muted transition-colors hover:bg-soft hover:text-foreground'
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

const GRAIN_OPTIONS = [
  { value: 'off', label: 'Off' },
  { value: 'on', label: 'On' },
] as const;

const TILT_OPTIONS = [
  { value: '0', label: 'Off' },
  { value: '1', label: 'Low' },
  { value: '2', label: 'Mid' },
  { value: '3', label: 'High' },
] as const;

const SEGMENT_ACTIVE =
  'rounded-lg border border-foreground bg-foreground px-2 py-1.5 font-mono text-xs font-medium text-background';
const SEGMENT_IDLE =
  'rounded-lg border border-line px-2 py-1.5 font-mono text-xs font-medium text-muted transition-colors hover:bg-soft hover:text-foreground';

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
 * @returns Settings button with the Tweaks panel
 */
function LayoutSettingsPanel() {
  const t = useTranslations('Header');
  const { open, toggle, close, triggerRef, panelRef, anchor } = usePopover();
  const { mounted, theme, setTheme } = useThemeSettings();
  const { grain, tilt, setGrain, setTilt } = useTweaks();

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={toggle}
        aria-label={t('settings')}
        aria-expanded={open}
        className={
          open
            ? 'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-foreground text-background'
            : 'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line text-muted transition-colors hover:bg-soft hover:text-foreground'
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
                tabIndex={-1}
                aria-hidden="true"
                onClick={close}
                className="fixed inset-0 z-40 cursor-default"
              />
              <div
                ref={panelRef}
                style={{
                  top: anchor.top,
                  right: anchor.right,
                  // A fixed panel can't be page-scrolled; on short screens it scrolls itself
                  maxHeight: `calc(100dvh - ${anchor.top}px - 1rem)`,
                }}
                className="fixed z-50 w-64 overflow-y-auto overscroll-contain rounded-2xl border border-line bg-card p-4 shadow-lg"
              >
                <div className="mb-3 flex items-center justify-between">
                  <p
                    id="tweaks-title"
                    className="text-sm font-semibold text-foreground"
                  >
                    Tweaks
                  </p>
                  <button
                    type="button"
                    onClick={close}
                    aria-label={t('closeSettings')}
                    className="flex h-6 w-6 items-center justify-center rounded-full text-muted transition-colors hover:bg-soft hover:text-foreground"
                  >
                    <span aria-hidden="true">✕</span>
                  </button>
                </div>

                <fieldset>
                  <legend className="mb-2 font-mono text-xs tracking-wide text-muted uppercase">
                    Theme
                  </legend>
                  <div className="grid grid-cols-3 gap-2">
                    {THEME_OPTIONS.map((option) => {
                      const active = mounted && theme === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setTheme(option.value)}
                          aria-pressed={active}
                          className={
                            active
                              ? 'flex flex-col items-center gap-1.5 rounded-xl border border-foreground bg-foreground px-2 py-3 text-background'
                              : 'flex flex-col items-center gap-1.5 rounded-xl border border-line px-2 py-3 text-muted transition-colors hover:bg-soft hover:text-foreground'
                          }
                        >
                          <span aria-hidden="true">{option.icon}</span>
                          <span className="text-xs font-medium">
                            {option.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <fieldset className="mt-4">
                  <legend className="mb-2 font-mono text-xs tracking-wide text-muted uppercase">
                    Grain
                  </legend>
                  <div className="grid grid-cols-2 gap-1.5">
                    {GRAIN_OPTIONS.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setGrain(option.value)}
                        aria-pressed={grain === option.value}
                        className={
                          grain === option.value ? SEGMENT_ACTIVE : SEGMENT_IDLE
                        }
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="mt-4">
                  <legend className="mb-2 font-mono text-xs tracking-wide text-muted uppercase">
                    Tilt
                  </legend>
                  <div className="grid grid-cols-4 gap-1.5">
                    {TILT_OPTIONS.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setTilt(option.value)}
                        aria-pressed={tilt === option.value}
                        className={
                          tilt === option.value ? SEGMENT_ACTIVE : SEGMENT_IDLE
                        }
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </fieldset>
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
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 max-[400px]:px-3">
        <LayoutLogo />
        <div className="flex items-center gap-3">
          <LayoutNav />
          <span
            aria-hidden="true"
            className="hidden h-5 w-px bg-line md:block"
          />
          <div className="flex items-center gap-1.5">
            <LayoutSearch />
            <LayoutLocaleSwitcher />
            <LayoutSettingsPanel />
            <LayoutGithubLink />
          </div>
        </div>
      </div>
    </header>
  );
}

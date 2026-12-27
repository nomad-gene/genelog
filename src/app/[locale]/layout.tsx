import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getMessages, getTranslations } from 'next-intl/server';
import { IBM_Plex_Mono, IBM_Plex_Sans_KR } from 'next/font/google';
import type { ReactNode } from 'react';
import { ThemeProvider } from '@/components/ThemeProvider';
import { routing } from '@/i18n/routing';
import { SITE_URL } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site';
import { TWEAKS_SCRIPT } from '@/lib/tweaks';
import { LayoutBackdrop } from './_components/LayoutBackdrop';
import { LayoutFooter } from './_components/LayoutFooter';
import { LayoutGrain } from './_components/LayoutGrain';
import { LayoutHeader } from './_components/LayoutHeader';
import './globals.css';

const plexSans = IBM_Plex_Sans_KR({
  variable: '--font-plex-sans',
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
});

const plexMono = IBM_Plex_Mono({
  variable: '--font-plex-mono',
  weight: ['400', '500'],
  subsets: ['latin'],
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Site');
  return {
    // Relative URLs in page metadata (canonical, OG images) resolve against this
    metadataBase: new URL(SITE_URL),
    title: { default: SITE_CONFIG.name, template: `%s · ${SITE_CONFIG.name}` },
    description: t('description'),
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/**
 * Locale root layout
 * Server Component
 * @returns Localized html document
 */
export default async function LocaleLayout({
  children,
}: {
  children: ReactNode;
}) {
  // Unknown locales are rejected in src/i18n/request.ts
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${plexSans.variable} ${plexMono.variable} h-full antialiased`}
    >
      <head>
        {/* Applies the grain/tilt cookies to <html> before first paint */}
        <script dangerouslySetInnerHTML={{ __html: TWEAKS_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col">
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <LayoutBackdrop />
            <LayoutHeader />
            <main className="flex flex-1 flex-col">{children}</main>
            <LayoutFooter />
            <LayoutGrain />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

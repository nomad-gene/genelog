import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['ko', 'ja', 'en'],
  defaultLocale: 'ko',
});

export type Locale = (typeof routing.locales)[number];

/** Posts are written in this language; translations sit next to them as `<slug>.<locale>.mdx`. */
export const ORIGINAL_LOCALE: Locale = routing.defaultLocale;

export function isLocale(value: string): value is Locale {
  return (routing.locales as readonly string[]).includes(value);
}

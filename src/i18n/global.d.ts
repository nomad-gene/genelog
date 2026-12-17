import type messages from '../../messages/ko.json';
import type { routing } from './routing';

// Typed message keys and locales for useTranslations / getTranslations / useLocale
declare module 'next-intl' {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}

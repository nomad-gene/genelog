import { hasLocale } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';
import { notFound } from 'next/navigation';
import * as rootParams from 'next/root-params';
import { routing } from './routing';

export default getRequestConfig(async ({ locale }) => {
  // An explicit locale (getTranslations({ locale })) wins: Route Handlers such as
  // /feed.xml have no [locale] segment, and root params are not supported there.
  // Otherwise read [locale] straight from the root layout segment (replaces setRequestLocale).
  const requested = locale ?? (await rootParams.locale());
  if (!hasLocale(routing.locales, requested)) {
    notFound();
  }

  return {
    locale: requested,
    messages: (await import(`../../messages/${requested}.json`)).default,
  };
});

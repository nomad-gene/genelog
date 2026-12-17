import { notFound } from 'next/navigation';

// No page lives at /<locale>/<one-segment>, but without this route such URLs
// (e.g. /ko/typo) skip the [locale] layout and get Next's bare default 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return [];
}

/**
 * Single-segment catch route
 * Server Component
 * @returns Always the localized 404
 */
export default function YearPage() {
  notFound();
}

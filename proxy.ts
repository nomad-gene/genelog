import createMiddleware from 'next-intl/middleware';
import { routing } from './src/i18n/routing';

export default createMiddleware(routing);

export const config = {
  // og/ (share images) has no locale; files with a dot (sitemap.xml, feed.xml, ...) are skipped too
  matcher: ['/((?!api|og(?:/|$)|_next|_vercel|.*\\..*).*)'],
};

import createMiddleware from 'next-intl/middleware';
import { routing } from './src/i18n/routing';

export default createMiddleware(routing);

export const config = {
  // og/ (share images) and search-index/ have no locale; files with a dot (sitemap.xml, feed.xml, ...) are skipped too
  matcher: ['/((?!api|og(?:/|$)|search-index(?:/|$)|_next|_vercel|.*\\..*).*)'],
};

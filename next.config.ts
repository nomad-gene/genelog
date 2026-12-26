import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
import { MEDIA_URL } from './src/lib/media';

const media = new URL(MEDIA_URL);

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    // Post media from the R2 bucket (see src/lib/media.ts)
    remotePatterns: [
      {
        protocol: media.protocol === 'http:' ? 'http' : 'https',
        hostname: media.hostname,
        port: media.port,
        pathname: `${media.pathname.replace(/\/$/, '')}/**`,
      },
    ],
  },
};

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

export default withNextIntl(nextConfig);

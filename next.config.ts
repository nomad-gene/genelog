import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
import { MEDIA_URL } from './src/lib/media';

const media = new URL(MEDIA_URL);

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    // Post media from the R2 bucket (see src/lib/media.ts). The media host serves
    // only the bucket, so any path on it is allowed; a path prefix in MEDIA_URL
    // would otherwise need its glob characters escaped.
    remotePatterns: [
      {
        protocol: media.protocol === 'http:' ? 'http' : 'https',
        hostname: media.hostname,
        port: media.port,
        pathname: '/**',
      },
    ],
  },
};

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

export default withNextIntl(nextConfig);

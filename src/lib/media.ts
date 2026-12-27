// Post media (photos, screenshots) lives in Cloudflare R2, not in git.
// Posts refer to it as `media:<path>` (e.g. `![alt](media:2026/12/foo.webp)`),
// resolved against MEDIA_URL at build time, so the bucket or its domain can
// change without touching any post.
// No path aliases here: next.config.ts imports this file.

const MEDIA_SCHEME = 'media:';

/** Base URL of the media bucket, no trailing slash. Override with the MEDIA_URL env var (e.g. an r2.dev URL). */
export const MEDIA_URL = (
  process.env.MEDIA_URL ?? 'https://media.nomadgene.dev'
).replace(/\/+$/, '');

/** True when the value uses the `media:` scheme. */
export function isMediaRef(value: string) {
  return value.startsWith(MEDIA_SCHEME);
}

/**
 * Turns `media:2026/12/foo.webp` into an absolute bucket URL.
 * Any other value is returned unchanged.
 */
export function resolveMedia(value: string) {
  if (!isMediaRef(value)) return value;
  const key = value.slice(MEDIA_SCHEME.length).replace(/^\/+/, '');
  if (!key) {
    throw new Error(
      `[media] "${value}" has no file path, e.g. media:2026/12/foo.webp`,
    );
  }
  // Encode each segment so "#", "?", spaces and non-ASCII stay part of the object key
  return `${MEDIA_URL}/${key.split('/').map(encodeURIComponent).join('/')}`;
}

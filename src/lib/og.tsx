import { ImageResponse } from 'next/og';
import type { Locale } from '@/i18n/routing';
import { SITE_CONFIG } from './site';

export const OG_SIZE = { width: 1200, height: 630 };

type FontWeight = 400 | 500 | 700;

/** Sans family whose glyphs cover each language (Plex KR has no kana/kanji). */
const SANS_FAMILY: Record<Locale, string> = {
  ko: 'IBM Plex Sans KR',
  ja: 'IBM Plex Sans JP',
  en: 'IBM Plex Sans',
};

/**
 * Fetches only the glyphs in `text` from Google Fonts (TTF, which satori can read).
 * Runs at build time; on failure the card falls back to the default Latin font.
 */
async function loadGoogleFont(
  family: string,
  weight: FontWeight,
  text: string,
) {
  const query = `family=${family.replaceAll(' ', '+')}:wght@${weight}&text=${encodeURIComponent(text)}`;
  try {
    const cssResponse = await fetch(
      `https://fonts.googleapis.com/css2?${query}`,
    );
    if (!cssResponse.ok) throw new Error(`CSS ${cssResponse.status}`);
    const css = await cssResponse.text();
    const url = css.match(
      /src: url\((.+?)\) format\('(?:opentype|truetype)'\)/,
    )?.[1];
    if (!url) throw new Error('no TTF/OTF source in the Google Fonts CSS');
    const fontResponse = await fetch(url);
    // An error page passed to satori as font data would crash the build
    if (!fontResponse.ok) throw new Error(`font ${fontResponse.status}`);
    const data = await fontResponse.arrayBuffer();
    return { name: family, data, weight, style: 'normal' as const };
  } catch (error) {
    console.warn(`[og] failed to load ${family} ${weight}:`, error);
    return null;
  }
}

type OgCardInput = {
  /** Language of the text on the card; picks the font */
  locale: Locale;
  /** Small mono line above the title, e.g. "개발 / 툴링" */
  eyebrow: string;
  title: string;
  /** Mono line at the bottom left, e.g. the date and tags */
  footer: string;
};

/**
 * Renders the 1200×630 share card used for Open Graph and Twitter.
 * The layout follows the site: dark background, accent gradient, mono labels.
 */
export async function renderOgCard({
  locale,
  eyebrow,
  title,
  footer,
}: OgCardInput) {
  const sans = SANS_FAMILY[locale];
  const brand = `~/${SITE_CONFIG.name}`;
  const fonts = (
    await Promise.all([
      loadGoogleFont(sans, 700, title),
      loadGoogleFont('IBM Plex Mono', 500, `${brand}${eyebrow}${footer}`),
      // Plex Mono has no Hangul or kana; those parts of the mono lines fall back to this
      loadGoogleFont(sans, 500, `${eyebrow}${footer}`),
    ])
  ).filter((font) => font !== null);

  // Long titles get a smaller size so they still fit in three lines
  const titleSize = title.length > 40 ? 56 : title.length > 22 ? 66 : 78;

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 80px',
        background: '#0c0d10',
        backgroundImage:
          'radial-gradient(circle at 92% 8%, rgba(107,155,255,0.38), transparent 42%), radial-gradient(circle at 78% 110%, rgba(139,92,246,0.30), transparent 46%)',
        color: '#e8e9ec',
        fontFamily: sans,
      }}
    >
      <div
        style={{
          display: 'flex',
          fontFamily: 'IBM Plex Mono',
          fontWeight: 500,
          fontSize: 26,
          color: '#9a9da6',
        }}
      >
        <span style={{ color: '#6b9bff' }}>{brand}</span>
        <span style={{ marginLeft: 18 }}>{eyebrow}</span>
      </div>
      <div
        style={{
          display: 'flex',
          fontSize: titleSize,
          fontWeight: 700,
          lineHeight: 1.25,
          letterSpacing: -2,
          maxWidth: 1000,
          // Korean wraps per syllable without this
          wordBreak: 'keep-all',
        }}
      >
        {title}
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontFamily: 'IBM Plex Mono',
          fontWeight: 500,
          fontSize: 24,
          color: '#9a9da6',
        }}
      >
        <span>{footer}</span>
        <div
          style={{
            display: 'flex',
            width: 120,
            height: 8,
            borderRadius: 8,
            backgroundImage:
              'linear-gradient(90deg, #6b9bff, #38bdf8, #8b5cf6)',
          }}
        />
      </div>
    </div>,
    { ...OG_SIZE, fonts },
  );
}

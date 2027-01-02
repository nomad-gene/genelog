'use client';

import { useTranslations } from 'next-intl';
import type { CSSProperties, ReactNode } from 'react';
import { useWalkingCats } from '../_hooks/useWalkingCats';
import styles from './walking-cats.module.css';

/** Bow tie colors, far apart in hue so each cat stands out */
const BOW_TIES = ['#e5484d', '#3b82f6', '#f5b400', '#22a06b', '#a855f7'];

/**
 * Pixel cats strip
 * Client Component
 * @returns A track with scenery where cats wander and play, come to a click and react to taps
 */
export function WalkingCats({
  count = 1,
  colorOffset = 0,
  children,
}: {
  count?: number;
  /** Index of the first bow tie color, so strips on one page differ */
  colorOffset?: number;
  /** Scenery drawn behind the cats */
  children?: ReactNode;
}) {
  const t = useTranslations('Common');
  const { trackRef, setCat, interact } = useWalkingCats(count, {
    meow: t.raw('catLines.meow') as string[],
    purr: t('catLines.purr'),
    hiss: t('catLines.hiss'),
  });

  return (
    <button
      ref={trackRef}
      type="button"
      aria-label={t('playWithCat')}
      onClick={interact}
      className="relative block h-11 w-full rounded-sm text-foreground"
    >
      {children}
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          ref={setCat(index)}
          aria-hidden="true"
          style={{ '--delay': `${-index * 0.7}s` } as CSSProperties}
          className={`${styles.cat} absolute bottom-0 left-0 z-20 flex h-full w-11 items-end justify-center md:w-[46px]`}
        >
          <svg
            viewBox="0 0 23 16"
            fill="currentColor"
            shapeRendering="crispEdges"
            className="w-[38px] md:w-full"
          >
            <path
              className={styles.tail}
              d="M8 11H4V10H3V9H2V6H1V3H3V5H4V8H5V9H8Z"
            />
            <g className={styles.paws}>
              <path d="M7 12H10V16H7ZM15 12H18V16H15Z" />
              <path
                opacity=".72"
                d="M10 12H12V15H13V16H11ZM17 12H19V15H20V16H18Z"
              />
            </g>
            <g data-part="body" className={styles.body}>
              <path d="M6 13V9H8V8H14V3H15V1H16V2H17V4H19V3H20V2H21V6H22V10H20V11H19V14H7V13Z" />
              <g fill={BOW_TIES[(index + colorOffset) % BOW_TIES.length]}>
                <path d="M14 10H15V11H16V12H15V13H14ZM19 10H18V11H17V12H18V13H19Z" />
                <path d="M16 11H17V12H16Z" />
                <path d="M16 11H17V12H16Z" fill="#000" opacity=".3" />
              </g>
              <path
                className={styles.eyes}
                fill="var(--background)"
                d="M16 6H17V8H16ZM20 6H21V8H20Z"
              />
            </g>
          </svg>
          {/* Floating z's while napping */}
          {['z', 'z', 'Z'].map((letter, z) => (
            <span
              key={z}
              style={{ '--z': z } as CSSProperties}
              className={`${styles.zzz} absolute -top-2 font-mono text-[10px] text-muted opacity-0`}
            >
              {letter}
            </span>
          ))}
          <span
            data-pop="heart"
            className="absolute -top-2 text-accent opacity-0"
          >
            ♥
          </span>
          <span
            data-pop="bubble"
            className="absolute -top-5 rounded-full border border-line bg-background px-1.5 font-mono text-[10px] leading-4 whitespace-nowrap text-muted opacity-0 data-[mood=hiss]:border-[#e5484d] data-[mood=hiss]:font-bold data-[mood=hiss]:text-[#e5484d] data-[mood=purr]:border-[#f472b6] data-[mood=purr]:text-[#db2777]"
          />
        </span>
      ))}
    </button>
  );
}

/** What a cat does when tapped, by how many taps came in a row */
export type CatReaction = 'heart' | 'meow' | 'purr' | 'hiss';

/** Taps closer together than this count as one streak */
export const TAP_STREAK_MS = 1200;

/**
 * Cat reaction to a tap streak: a heart, then meows, then purring, and a hiss
 * when pestered too long
 */
export function catReaction(taps: number): CatReaction {
  if (taps <= 1) return 'heart';
  if (taps === 2) return 'meow';
  if (taps <= 4) return 'purr';
  return 'hiss';
}

/** Random item from a non-empty list */
export function pickOne<T>(list: readonly T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

/** Random number between min and max */
export function between(min: number, max: number) {
  return min + Math.random() * (max - min);
}

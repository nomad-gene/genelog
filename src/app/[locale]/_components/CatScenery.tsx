/** Rope bands on the tower posts, every other row */
const ROPE = Array.from({ length: 9 }, (_, i) => 7 + i * 2)
  .map(
    (y) => `M4 ${y}H7V${y + 1}H4Z${y > 14 ? `M14 ${y}H17V${y + 1}H14Z` : ''}`,
  )
  .join('');

const PIXEL = {
  'aria-hidden': true,
  shapeRendering: 'crispEdges',
} as const;

/**
 * Pixel cat tower
 * Server Component
 * @returns A two-level scratching tower with a dangling toy; cats scratch it or climb to its shelves
 */
export function CatTower({ className = '' }: { className?: string }) {
  return (
    <svg
      {...PIXEL}
      data-spot="tower"
      viewBox="0 0 22 26"
      className={`absolute bottom-0 h-11 origin-bottom md:h-[52px] ${className}`}
    >
      <g fill="var(--muted)">
        <path d="M4 6H7V24H4ZM14 15H17V24H14Z" />
        <path d="M1 24H21V26H1Z" />
      </g>
      <path d={ROPE} fill="var(--background)" opacity=".35" />
      <g fill="var(--foreground)" opacity=".7">
        <path d="M0 4H11V6H0ZM10 13H21V15H10Z" />
      </g>
      <path d="M9 6H10V10H9Z" fill="var(--muted)" />
      <path d="M8 10H11V13H8Z" fill="var(--accent)" />
    </svg>
  );
}

/**
 * Pixel yarn ball
 * Server Component
 * @returns A ball of yarn with a loose thread; cats bat it and chase it as it rolls
 * (stacked like the box, and after it, so it rolls in front of the box rather than behind)
 */
export function YarnBall({ className = '' }: { className?: string }) {
  return (
    <svg
      {...PIXEL}
      data-spot="yarn"
      viewBox="0 0 12 7"
      className={`absolute bottom-0 z-10 h-3.5 md:h-4 ${className}`}
    >
      <g fill="#f472b6">
        <path d="M2 0H5V1H6V2H7V5H6V6H5V7H2V6H1V5H0V2H1V1H2Z" />
        <path d="M7 6H12V7H7Z" opacity=".7" />
      </g>
      <path
        d="M2 2H3V3H4V4H5V5H4V4H3V3H2ZM4 1H5V2H4Z"
        fill="#000"
        opacity=".2"
      />
    </svg>
  );
}

/**
 * Pixel food bowl
 * Server Component
 * @returns A bowl heaped with kibble
 */
export function FoodBowl({ className = '' }: { className?: string }) {
  return (
    <svg
      {...PIXEL}
      viewBox="0 0 12 6"
      className={`absolute bottom-0 h-3 md:h-3.5 ${className}`}
    >
      <path d="M3 0H9V1H10V2H2V1H3Z" fill="#c98a4b" />
      <path d="M0 2H12V3H11V5H10V6H2V5H1V3H0Z" fill="var(--accent)" />
      <path d="M1 3H11V4H1Z" fill="#fff" opacity=".3" />
    </svg>
  );
}

/**
 * Pixel cardboard box
 * Server Component
 * @returns An open box, wider than a cat; a cat sits in it with only its head showing
 */
export function CatBox({ className = '' }: { className?: string }) {
  return (
    <svg
      {...PIXEL}
      data-spot="box"
      viewBox="0 0 24 6"
      className={`absolute bottom-0 z-10 h-[15px] origin-bottom md:h-[18px] ${className}`}
    >
      <path d="M0 0H3V2H0ZM21 0H24V2H21Z" fill="#a8824e" />
      <path d="M0 2H24V6H0Z" fill="#c8a16a" />
      <path d="M1 2H23V3H1Z" fill="#000" opacity=".25" />
      <path d="M10 3.5H14V4.5H10Z" fill="#000" opacity=".15" />
    </svg>
  );
}

/**
 * Pixel floor cushion
 * Server Component
 * @returns A round cushion; a cat steps onto it to loaf and nap
 */
export function CatCushion({ className = '' }: { className?: string }) {
  return (
    <svg
      {...PIXEL}
      data-spot="nap"
      viewBox="0 0 26 5"
      className={`absolute bottom-0 h-2 md:h-2.5 ${className}`}
    >
      <path
        d="M3 0H23V1H25V4H24V5H2V4H1V1H3Z"
        fill="var(--accent)"
        opacity=".55"
      />
      <path d="M3 1H23V2H3Z" fill="#fff" opacity=".35" />
      <path d="M12 2H14V3H12Z" fill="var(--accent)" />
    </svg>
  );
}

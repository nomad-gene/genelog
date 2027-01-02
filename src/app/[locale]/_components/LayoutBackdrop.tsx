// Tileable fractal noise; no image file needed
const NOISE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

/**
 * Optional static film grain
 * Server Component
 * @returns A light texture when the reader enables grain
 */
export function LayoutBackdrop() {
  return (
    <div
      aria-hidden="true"
      style={{ backgroundImage: NOISE }}
      className="site-grain pointer-events-none fixed inset-0 z-[60] hidden opacity-[0.055] grain-on:block"
    />
  );
}

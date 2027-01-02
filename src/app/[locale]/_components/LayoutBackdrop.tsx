// Tileable fractal noise; no image file needed
const NOISE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

/**
 * Background gradient and film grain
 * Server Component
 * @returns Decorative gradient behind the page and the noise layer above it (only when <html data-grain="on">)
 */
export function LayoutBackdrop() {
  return (
    <>
      <div
        aria-hidden="true"
        className="site-backdrop pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-48 -left-40 h-[34rem] w-[34rem] rounded-full bg-accent/14 blur-3xl" />
        <div className="absolute -top-32 -right-48 h-[30rem] w-[30rem] rounded-full bg-accent-3/12 blur-3xl" />
        <div className="absolute top-[28rem] left-1/3 h-[22rem] w-[22rem] rounded-full bg-accent-2/10 blur-3xl" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60] hidden overflow-hidden grain-on:block"
      >
        <div
          style={{ backgroundImage: NOISE }}
          className="site-grain absolute -inset-1/2 animate-grain opacity-[0.07] dark:opacity-[0.09]"
        />
      </div>
    </>
  );
}

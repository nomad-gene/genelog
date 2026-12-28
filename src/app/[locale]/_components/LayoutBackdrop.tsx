/**
 * Background gradient
 * Server Component
 * @returns Decorative background layer
 */
export function LayoutBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="site-backdrop pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -top-48 -left-40 h-[34rem] w-[34rem] rounded-full bg-accent/14 blur-3xl" />
      <div className="absolute -top-32 -right-48 h-[30rem] w-[30rem] rounded-full bg-accent-3/12 blur-3xl" />
      <div className="absolute top-[28rem] left-1/3 h-[22rem] w-[22rem] rounded-full bg-accent-2/10 blur-3xl" />
    </div>
  );
}

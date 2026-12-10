import { useHome } from '../_hooks/useHome';

/**
 * Home tag ticker
 * Server Component
 * @returns Tag marquee strip
 */
export function HomeTicker() {
  const { tickerWords } = useHome();

  return (
    <div
      aria-hidden="true"
      className="-mx-6 mt-18 animate-rise overflow-hidden border-y border-line [animation-delay:450ms]"
    >
      <div className="flex w-max animate-marquee gap-10 py-3.5 font-mono text-[13px] whitespace-nowrap text-muted hover:[animation-play-state:paused]">
        {tickerWords.map((word, index) => (
          <span key={`${word}-${index}`}>{word}</span>
        ))}
      </div>
    </div>
  );
}

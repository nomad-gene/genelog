import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { PATH } from '@/lib/paths';
import { useHome } from '../_hooks/useHome';
import { HomeHeroRing } from './HomeHeroRing';

/**
 * Home hero
 * Server Component
 * @returns Hero section
 */
export function HomeHero() {
  const { mottoLead, mottoWords, orbitText, intro, profileImage, profileAlt } =
    useHome();

  return (
    <section className="flex flex-wrap-reverse items-center justify-between gap-12">
      <div className="min-w-0 flex-[1_1_32rem]">
        <p className="animate-rise font-mono text-[13px] text-muted [animation-delay:50ms]">
          ~/genelog $ <span className="text-accent">cat motto</span>
        </p>
        <h1 className="mt-5 animate-rise text-5xl leading-[1.1] font-bold tracking-[-0.045em] [animation-delay:150ms] sm:text-7xl">
          {mottoLead}
          <br />
          <span className="inline-flex items-end gap-1.5">
            <span className="inline-block h-[1.15em] overflow-hidden align-bottom">
              <span className="flex animate-word-cycle flex-col leading-[1.15] text-accent">
                {mottoWords.map((word, index) => (
                  <span key={`${word}-${index}`} aria-hidden={index > 0}>
                    {word}
                  </span>
                ))}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="mb-[0.12em] inline-block h-[0.9em] w-1.5 animate-caret bg-foreground"
            />
          </span>
        </h1>
        <p className="mt-7 max-w-xl animate-rise text-lg leading-[1.75] text-muted [animation-delay:300ms]">
          {intro}
        </p>
        <Link
          href={PATH.about}
          className="group/about mt-8 inline-flex animate-rise items-center gap-2.5 font-mono text-sm text-foreground transition-colors [animation-delay:400ms] hover:text-accent"
        >
          <span
            aria-hidden="true"
            className="size-2 animate-ping-soft rounded-full bg-accent"
          />
          about me
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover/about:translate-x-1"
          >
            →
          </span>
        </Link>
      </div>

      <Link
        href={PATH.about}
        aria-label="About"
        className="group relative block size-[248px] shrink-0 animate-rise [animation-delay:250ms]"
      >
        <svg
          viewBox="0 0 248 248"
          aria-hidden="true"
          className="absolute inset-0 animate-spin-slow group-hover:[animation-duration:6s]"
        >
          <defs>
            <path
              id="home-orbit"
              d="M124,124 m-112,0 a112,112 0 1,1 224,0 a112,112 0 1,1 -224,0"
            />
          </defs>
          <text className="fill-muted font-mono text-[12.5px] tracking-[3px]">
            <textPath href="#home-orbit">{orbitText}</textPath>
          </text>
        </svg>
        <HomeHeroRing />
        <span className="absolute inset-[34px] overflow-hidden rounded-full border-[5px] border-background bg-background">
          <Image
            src={profileImage}
            alt={profileAlt}
            fill
            priority
            sizes="180px"
            className="object-cover object-[50%_30%] transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-110 group-hover:-rotate-3"
          />
        </span>
      </Link>
    </section>
  );
}

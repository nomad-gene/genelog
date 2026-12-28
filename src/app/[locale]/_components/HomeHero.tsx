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
    <section className="grid grid-cols-[88px_minmax(0,1fr)] items-center gap-x-4 md:grid-cols-[minmax(0,1fr)_auto] md:gap-x-8">
      <div className="contents">
        <p className="col-start-2 row-start-1 animate-rise self-end font-mono text-[12px] text-muted [animation-delay:50ms] md:col-start-1 md:text-[13px]">
          ~/genelog $ <span className="text-accent">cat motto</span>
        </p>
        <h1 className="col-span-2 row-start-3 mt-5 animate-rise text-[clamp(36px,12vw,52px)] leading-[1.1] font-bold tracking-[-0.045em] [animation-delay:150ms] md:col-span-1 md:row-start-2 md:text-[clamp(54px,6.5vw,76px)]">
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
        <p className="col-span-2 row-start-4 mt-4 max-w-xl animate-rise text-[16px] leading-[1.72] text-pretty text-muted [animation-delay:300ms] md:col-span-1 md:row-start-3 md:mt-7 md:text-lg">
          {intro}
        </p>
        <Link
          href={PATH.about}
          className="group/about col-start-2 row-start-2 mt-1 inline-flex w-fit animate-rise items-center gap-2 self-start font-mono text-[13px] text-foreground transition-colors [animation-delay:400ms] hover:text-accent md:col-start-1 md:row-start-4 md:mt-8 md:text-sm"
        >
          <span
            aria-hidden="true"
            className="hidden size-2 animate-ping-soft rounded-full bg-accent md:inline-block"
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
        className="group relative col-start-1 row-span-2 row-start-1 block size-[88px] animate-rise overflow-clip [animation-delay:250ms] md:col-start-2 md:row-span-4 md:row-start-1 md:size-[184px] lg:size-[248px]"
      >
        <svg
          viewBox="0 0 248 248"
          aria-hidden="true"
          className="absolute inset-0 hidden animate-spin-slow group-hover:[animation-duration:6s] md:block"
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
        <span className="absolute inset-[3px] overflow-hidden rounded-full border-[3px] border-background bg-background md:inset-[13.7%] md:border-[5px]">
          <Image
            src={profileImage}
            alt={profileAlt}
            fill
            loading="eager"
            sizes="(min-width: 1024px) 180px, (min-width: 768px) 134px, 82px"
            className="object-cover object-[50%_30%] transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-110 group-hover:-rotate-3"
          />
        </span>
      </Link>
    </section>
  );
}

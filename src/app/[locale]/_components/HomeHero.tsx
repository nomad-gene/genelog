import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import { PATH } from '@/lib/paths';
import { HomeHeroIndex } from './HomeHeroIndex';
import { HomeHeroPhoto } from './HomeHeroPhoto';
import styles from './home-hero.module.css';

const greetingTags = {
  line: (text: ReactNode) => <span className="block">{text}</span>,
  name: (text: ReactNode) => <span className="text-accent">{text}</span>,
};

/**
 * Home hero
 * Server Component
 * @returns Introduction, blog index and profile photo
 */
export function HomeHero() {
  const t = useTranslations('Site');

  return (
    <section
      className={`${styles.hero} relative isolate grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 md:gap-x-8 lg:grid-cols-[minmax(0,1fr)_auto_auto] lg:gap-x-0`}
    >
      <p className="col-start-1 row-start-1 self-end font-mono text-xs text-muted md:text-[13px]">
        ~/genelog $ <span className="text-accent">whoami</span>
      </p>
      <h1 className="col-start-1 row-start-2 mt-3 text-[clamp(25px,6.9vw,40px)] leading-[1.22] font-bold tracking-[-0.05em] md:mt-4 md:text-[clamp(44px,5vw,58px)]">
        {t.rich('greeting', greetingTags)}
      </h1>
      <p className="col-span-2 row-start-3 mt-5 max-w-xl text-[16px] leading-[1.72] text-pretty text-muted md:col-span-1 md:text-lg">
        {t('intro')}
      </p>
      <div className="col-span-2 row-start-4 mt-3 flex flex-wrap items-center justify-between gap-x-3 md:col-span-1 md:mt-5 md:justify-start md:gap-x-8 lg:contents">
        <Link
          href={PATH.about}
          className="group/about col-start-1 row-start-4 inline-flex min-h-11 w-fit items-center gap-2 font-mono text-[13px] transition-colors hover:text-accent md:text-sm lg:mt-4"
        >
          <span
            aria-hidden="true"
            className="hidden size-2 rounded-full bg-accent md:inline-block"
          />
          about me
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover/about:translate-x-1"
          >
            →
          </span>
        </Link>
        <HomeHeroIndex />
      </div>
      <HomeHeroPhoto />
    </section>
  );
}

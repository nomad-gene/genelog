import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { PATH } from '@/lib/paths';
import { useHome } from '../_hooks/useHome';

/**
 * Home profile photo
 * Server Component
 * @returns A taped instant print linking to About
 */
export function HomeHeroPhoto() {
  const t = useTranslations('Home');
  const { profileImage } = useHome();

  return (
    <Link
      href={PATH.about}
      aria-label={t('aboutLink')}
      className="group relative col-start-2 row-span-2 row-start-1 mt-2 mr-2 block w-[clamp(82px,25vw,128px)] rotate-6 rounded-[2px] bg-white p-1 shadow-[0_0_0_1px_#17294b14,0_6px_18px_-3px_#28345926,0_2px_3px_#18315612] md:row-span-4 md:mr-7 md:w-44 md:p-2 lg:col-start-3 lg:mr-10 lg:-ml-5 lg:w-[198px] lg:p-[9px]"
    >
      <span
        aria-hidden="true"
        className="absolute -top-[4%] left-[27%] z-10 h-[11%] w-[46%] -rotate-12 bg-[#a9c5f8bd] [background-image:repeating-linear-gradient(45deg,#fff2_0_2px,transparent_2px_4px)] [clip-path:polygon(0_0,100%_0,98%_25%,100%_50%,98%_75%,100%_100%,0_100%,2%_75%,0_50%,2%_25%)]"
      />
      <span className="relative block aspect-square overflow-hidden">
        <Image
          src={profileImage}
          alt=""
          fill
          preload
          sizes="(min-width: 1024px) 180px, (min-width: 768px) 160px, (min-width: 512px) 120px, 25vw"
          className="object-cover object-[50%_30%]"
        />
      </span>
      <span
        aria-hidden="true"
        className="flex items-center justify-between px-[4%] pt-[3%]"
      >
        <span className="font-[family-name:Georgia,serif] text-[clamp(12px,2.9vw,21px)] leading-none font-bold tracking-[-0.06em] text-[#394353] italic">
          gene
        </span>
        <svg
          viewBox="0 0 28 28"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="w-[16%] -rotate-12 text-blue-600"
        >
          <circle cx="14" cy="14" r="12" />
          <path d="M10 8v4M7 16q6 10 14 0" />
          <path
            d="M18 8v4"
            className="origin-[18px_11px] transition-transform group-hover:rotate-90 group-focus-visible:rotate-90"
          />
        </svg>
      </span>
    </Link>
  );
}

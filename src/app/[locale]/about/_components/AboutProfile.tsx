import Image from 'next/image';
import { MdxImageZoom } from '@/components/post/MdxImageZoom';
import { PromptLine } from '@/components/PromptLine';
import { useAbout } from '../_hooks/useAbout';

/**
 * About profile
 * Server Component
 * @returns Avatar, name, role and a short bio
 */
export function AboutProfile() {
  const { name, role, bio, profileImage, profileAlt } = useAbout();

  return (
    <header className="animate-rise">
      <PromptLine command={'cat about.md'} />
      <div className="mt-6 flex items-center gap-5">
        <div className="w-24 shrink-0 sm:w-32">
          <MdxImageZoom src={profileImage} alt={profileAlt}>
            <span className="relative block aspect-square overflow-hidden rounded-full border border-line">
              <Image
                src={profileImage}
                alt={profileAlt}
                fill
                sizes="(min-width: 640px) 136px, 102px"
                className="object-cover"
              />
            </span>
          </MdxImageZoom>
        </div>
        <div className="min-w-0">
          <h1 className="text-[30px] font-bold tracking-[-0.03em] sm:text-[38px]">
            {name}
          </h1>
          <p className="mt-1 font-mono text-sm text-muted">{role}</p>
        </div>
      </div>
      <div className="mt-8 max-w-2xl space-y-3 text-[17px] leading-[1.8] text-muted">
        {bio.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </header>
  );
}

import Image from 'next/image';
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
      <p className="font-mono text-xs tracking-wide text-muted uppercase">
        About
      </p>
      <div className="mt-6 flex items-center gap-5">
        <span className="relative size-20 shrink-0 overflow-hidden rounded-full border border-line sm:size-24">
          <Image
            src={profileImage}
            alt={profileAlt}
            fill
            sizes="96px"
            className="object-cover object-[50%_30%]"
          />
        </span>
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

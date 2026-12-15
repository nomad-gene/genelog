import { ABOUT } from '@/lib/about';
import { SITE_CONFIG } from '@/lib/site';

/**
 * About data
 * Server Hook
 * @returns Profile, stack groups and outbound links
 */
export function useAbout() {
  const { name, role, bio, stack, profileAppUrl } = ABOUT;

  // A link without a real URL yet is shown as "coming soon" instead of a dead link.
  const githubUrl =
    SITE_CONFIG.githubUrl === '#' ? null : SITE_CONFIG.githubUrl;
  const links = [
    {
      label: 'Profile',
      description: '자세한 소개와 포트폴리오',
      href: profileAppUrl,
    },
    {
      label: 'GitHub',
      description: '코드와 이 블로그의 소스',
      href: githubUrl,
    },
  ];

  return {
    name,
    role,
    bio,
    stack,
    links,
    profileImage: SITE_CONFIG.profileImage,
    profileAlt: `${name} profile`,
  };
}

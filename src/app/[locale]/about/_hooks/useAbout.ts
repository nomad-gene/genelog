import { useLocale, useTranslations } from 'next-intl';
import { ABOUT } from '@/lib/about';
import { SITE_CONFIG } from '@/lib/site';

/**
 * About data
 * Server Hook
 * @returns Profile, stack groups and outbound links
 */
export function useAbout() {
  const t = useTranslations('About');
  const { name, role, bio, stack, profileAppUrl } = ABOUT;

  // A link without a real URL yet is shown as "coming soon" instead of a dead link.
  const githubUrl =
    SITE_CONFIG.githubUrl === '#' ? null : SITE_CONFIG.githubUrl;
  const links = [
    {
      label: 'Profile',
      description: t('profile'),
      href: profileAppUrl,
    },
    {
      label: 'GitHub',
      description: t('github'),
      href: githubUrl,
    },
  ];

  return {
    name,
    role,
    bio: bio[useLocale()],
    comingSoon: t('comingSoon'),
    stack,
    links,
    profileImage: SITE_CONFIG.profileImage,
    profileAlt: `${name} profile`,
  };
}

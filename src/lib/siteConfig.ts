/**
 * Site & Branding Configuration
 * Update this single file to customize the app name, branding, contact details,
 * social links, and landing page options for your own deployment.
 */

export interface SocialLinkConfig {
  id: 'website' | 'instagram' | 'facebook' | 'youtube' | 'email' | 'github';
  label: string;
  description: string;
  href: string;
  linkText: string;
}

export interface FeaturedLinkConfig {
  name: string;
  href: string;
}

export const SITE_CONFIG = {
  appName: 'Finance Tracker',
  appDescription:
    'A comprehensive personal finance management application to track your income, expenses, and budgets.',
  ownerName: 'Technical Himanshu',
  ownerUrl: 'https://www.technicalhimanshu.in',
  supportEmail: 'support@technicalhimanshu.in',

  /** Set to true only after replacing the sample testimonials in Landing.tsx with real reviews. */
  showSampleTestimonials: false,

  socialLinks: [
    {
      id: 'website',
      label: 'Website',
      description: 'Visit our main website',
      href: 'https://www.technicalhimanshu.in',
      linkText: 'www.technicalhimanshu.in',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      description: 'Follow us on Instagram',
      href: 'https://www.instagram.com/technicalhimanshu',
      linkText: '@technicalhimanshu',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      description: 'Like our Facebook page',
      href: 'https://www.facebook.com/technicalhimanshu.in',
      linkText: 'Technical Himanshu',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      description: 'Subscribe to our channel',
      href: 'https://www.youtube.com/@techfixhub',
      linkText: '@techfixhub',
    },
    {
      id: 'email',
      label: 'Email Support',
      description: 'Get help via email',
      href: 'mailto:support@technicalhimanshu.in',
      linkText: 'support@technicalhimanshu.in',
    },
    {
      id: 'github',
      label: 'GitHub',
      description: 'Check our repositories',
      href: 'https://github.com/himanshuksah',
      linkText: 'himanshuksah',
    },
  ] satisfies SocialLinkConfig[],

  featuredLinksTitle: 'From Technical Himanshu',
  featuredLinks: [
    { name: 'BundleCraft Plugin', href: 'https://bundlecraft.technicalhimanshu.in' },
    { name: 'SEO Toolkit Pro', href: 'https://seotoolkitpro.in' },
    { name: 'Toolify - Tools Hub', href: 'https://toolifypro.in' },
    { name: 'SastaGPL - Marketplace', href: 'https://sastagpl.in' },
  ] satisfies FeaturedLinkConfig[],
};

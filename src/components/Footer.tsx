import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { Globe, Instagram, Facebook, Youtube, Mail, Github } from 'lucide-react';
import { SITE_CONFIG, type SocialLinkConfig } from '@/lib/siteConfig';

const SOCIAL_ICON_MAP: Record<SocialLinkConfig['id'], typeof Globe> = {
  website: Globe,
  instagram: Instagram,
  facebook: Facebook,
  youtube: Youtube,
  email: Mail,
  github: Github,
};

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const legalLinks = [
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
    { name: 'Terms & Conditions', path: '/terms' },
    { name: 'Privacy Policy', path: '/privacy' },
    { name: 'Disclaimer', path: '/disclaimer' },
    { name: 'Cookie Policy', path: '/cookie-policy' },
    { name: 'DMCA', path: '/dmca' },
  ];

  const quickAccessLinks = [
    { name: 'Home', path: '/' },
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Login', path: '/login' },
    { name: 'Sign Up', path: '/signup' },
    { name: 'Password Reset', path: '/reset-password' },
  ];

  return (
    <footer className="border-t border-border/50 bg-card/50 backdrop-blur-sm mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className={`grid grid-cols-2 sm:grid-cols-2 ${SITE_CONFIG.featuredLinks.length > 0 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-6 sm:gap-8 mb-8`}>
          {/* Section 1: Logo, Description & Social Links */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-1 space-y-4">
            <Logo iconSize="sm" />
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {SITE_CONFIG.appDescription}
            </p>
            {SITE_CONFIG.socialLinks.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {SITE_CONFIG.socialLinks.map((social) => {
                  const Icon = SOCIAL_ICON_MAP[social.id];
                  return (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-muted/50 hover:bg-primary/10 hover:text-primary transition-colors"
                      aria-label={social.label}
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Section 2: Legal Pages */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="font-semibold text-foreground text-sm sm:text-base">Legal</h3>
            <ul className="space-y-1.5 sm:space-y-2">
              {legalLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 3: Quick Access */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="font-semibold text-foreground text-sm sm:text-base">Quick Access</h3>
            <ul className="space-y-1.5 sm:space-y-2">
              {quickAccessLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 4: Featured Links */}
          {SITE_CONFIG.featuredLinks.length > 0 && (
            <div className="col-span-2 sm:col-span-1 space-y-3 sm:space-y-4">
              <h3 className="font-semibold text-foreground text-sm sm:text-base">{SITE_CONFIG.featuredLinksTitle}</h3>
              <ul className="grid grid-cols-2 sm:grid-cols-1 gap-1.5 sm:gap-2">
                {SITE_CONFIG.featuredLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Copyright */}
        <div className="pt-6 border-t border-border/50 text-center">
          <p className="text-xs sm:text-sm text-muted-foreground">
            Created with ❤️ By{' '}
            {SITE_CONFIG.ownerUrl ? (
              <a
                href={SITE_CONFIG.ownerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium transition-colors"
              >
                {SITE_CONFIG.ownerName}
              </a>
            ) : (
              <span className="font-medium">{SITE_CONFIG.ownerName}</span>
            )}
            . Copyright © {currentYear} All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

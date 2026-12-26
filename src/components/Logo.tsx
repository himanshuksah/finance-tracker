import { Wallet } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SITE_CONFIG } from '@/lib/siteConfig';

interface LogoProps {
  className?: string;
  iconSize?: 'sm' | 'md' | 'lg';
}

export const Logo = ({ className, iconSize = 'md' }: LogoProps) => {
  const sizes = {
    sm: { container: 'w-10 h-10', icon: 'w-5 h-5', title: 'text-lg', subtitle: 'text-xs' },
    md: { container: 'w-14 h-14', icon: 'w-7 h-7', title: 'text-2xl', subtitle: 'text-sm' },
    lg: { container: 'w-16 h-16', icon: 'w-8 h-8', title: 'text-3xl', subtitle: 'text-base' },
  };

  const size = sizes[iconSize];

  return (
    <div className={cn('flex items-start gap-3', className)}>
      <div className={cn(
        'bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0',
        size.container
      )}>
        <Wallet className={cn('text-primary-foreground', size.icon)} />
      </div>
      <div className="flex flex-col">
        <h1 className={cn(
          'font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent leading-tight',
          size.title
        )}>
          {SITE_CONFIG.appName}
        </h1>
        {SITE_CONFIG.ownerName && (
          <p className={cn('text-muted-foreground', size.subtitle)}>
            By{' '}
            {SITE_CONFIG.ownerUrl ? (
              <a
                href={SITE_CONFIG.ownerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors underline-offset-2 hover:underline"
              >
                {SITE_CONFIG.ownerName}
              </a>
            ) : (
              <span>{SITE_CONFIG.ownerName}</span>
            )}
          </p>
        )}
      </div>
    </div>
  );
};

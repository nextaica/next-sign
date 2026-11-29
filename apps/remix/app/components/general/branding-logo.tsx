import { cn } from '@documenso/ui/lib/utils';
import type { ImgHTMLAttributes } from 'react';

export type LogoProps = ImgHTMLAttributes<HTMLImageElement>;

export const BrandingLogo = ({ className, alt = 'NEXT Sign', ...props }: LogoProps) => {
  return (
    <>
      <img src="/static/logo.png" alt={alt} className={cn(className, 'dark:hidden')} {...props} />
      <img src="/static/logo-dark.png" alt={alt} className={cn(className, 'hidden dark:inline-block')} {...props} />
    </>
  );
};

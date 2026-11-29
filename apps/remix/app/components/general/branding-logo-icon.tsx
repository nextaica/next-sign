import type { ImgHTMLAttributes } from 'react';

export type LogoProps = ImgHTMLAttributes<HTMLImageElement>;

export const BrandingLogoIcon = ({ className, alt = 'NEXT Sign', ...props }: LogoProps) => {
  return <img src="/static/logo-icon.png" alt={alt} className={className} {...props} />;
};

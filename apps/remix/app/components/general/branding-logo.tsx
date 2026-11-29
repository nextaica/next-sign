import type { ImgHTMLAttributes } from 'react';

export type LogoProps = ImgHTMLAttributes<HTMLImageElement>;

export const BrandingLogo = ({ className, alt = 'NEXT Sign', ...props }: LogoProps) => {
  return <img src="/static/logo.png" alt={alt} className={className} {...props} />;
};

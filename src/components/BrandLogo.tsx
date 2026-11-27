import { useState } from 'react';
import logoEvofix from '../assets/images/logo_evofix.jpg';

interface BrandLogoProps {
  imgClassName?: string;
  textClassName?: string;
}

/**
 * Renders the Evo Fix brand logo image with a text fallback if loading fails.
 */
export function BrandLogo({
  imgClassName = 'h-12 w-auto rounded-lg object-contain sm:h-14',
  textClassName = 'font-display text-xl font-extrabold tracking-tight text-[#F6F2EE]',
}: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return <span className={textClassName}>Evo Fix</span>;
  }

  return (
    <img
      src={logoEvofix}
      alt="Evo Fix 027"
      onError={() => setImgError(true)}
      className={imgClassName}
    />
  );
}

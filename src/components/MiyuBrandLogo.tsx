interface MiyuBrandLogoProps {
  variant?: 'header' | 'footer';
}

export function MiyuBrandLogo({ variant = 'header' }: MiyuBrandLogoProps) {
  const isFooter = variant === 'footer';
  const gradId = isFooter ? 'miyuGoldGradFooter' : 'miyuGoldGradHeader';

  // 32px sur téléphone, 40px sur ordinateur dans le header ; plus petit dans le footer
  const motifClass = isFooter
    ? 'logo-motif h-7 w-auto shrink-0 bg-transparent'
    : 'logo-motif h-8 w-auto shrink-0 bg-transparent sm:h-10';

  const textClass = isFooter
    ? 'logo-text font-display text-xl font-medium tracking-[4px] text-[#D4AF37] uppercase leading-none'
    : 'logo-text font-display text-[22px] font-medium tracking-[4px] text-[#D4AF37] uppercase leading-none sm:text-[32px]';

  return (
    <div
      className={`logo-miyu inline-flex items-center bg-transparent ${
        isFooter ? 'gap-2.5' : 'gap-2 sm:gap-3.5'
      }`}
    >
      {/* Motif vectoriel SVG officiel MIYU — fond transparent, trait doré métallisé */}
      <svg
        className={motifClass}
        viewBox="0 0 60 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D4AF37" />
            <stop offset="50%" stopColor="#C9A86A" />
            <stop offset="100%" stopColor="#F5E6B8" />
          </linearGradient>
        </defs>

        <g
          stroke={`url(#${gradId})`}
          strokeWidth="4.2"
          strokeLinecap="butt"
          strokeLinejoin="miter"
          fill="none"
        >
          <path d="M 3 30 A 27 27 0 0 1 21 4.54 L 21 91.46" />
          <path d="M 4.6 76 A 27 27 0 0 0 21 91.46" />
          <path d="M 3 40 L 3 66" />
          <path d="M 3 66 A 18 18 0 0 1 21 49.5" />
          <path d="M 21 39 A 18 18 0 0 1 39 21" />
          <path d="M 39 18.9 L 39 91.46" />
          <path d="M 39 4.54 A 27 27 0 0 1 57 30 L 57 56" />
          <path d="M 57 67 L 57 68 A 27 27 0 0 1 39 91.46" />
        </g>
      </svg>

      {/* Texte HTML serif élégante dorée #D4AF37 avec accents obligatoires */}
      <span className={textClass}>MÌYÙ</span>
    </div>
  );
}

export default MiyuBrandLogo;


import { useState } from 'react';
import {
  Flame,
  Martini,
  Music,
  Sparkles,
  Utensils,
  UtensilsCrossed,
  Wine,
} from 'lucide-react';
import type { PhotoCrop, VisualVariant } from '../data/miyuData';

interface MiyuPhotoProps {
  photo: PhotoCrop;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
}

function renderVariantArtwork(variant: VisualVariant = 'dining') {
  switch (variant) {
    case 'sushi':
      return (
        <svg
          className="h-11 w-11 text-[#D4AF37]"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="6"
            y="18"
            width="16"
            height="12"
            rx="6"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <rect
            x="26"
            y="18"
            width="16"
            height="12"
            rx="6"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M8 14L40 10M8 36L40 38"
            stroke="#C9A86A"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="14" cy="24" r="2.2" fill="currentColor" />
          <circle cx="34" cy="24" r="2.2" fill="currentColor" />
        </svg>
      );
    case 'wok':
      return <Utensils className="h-9 w-9 text-[#D4AF37]" aria-hidden="true" />;
    case 'grill':
      return <Flame className="h-9 w-9 text-[#D4AF37]" aria-hidden="true" />;
    case 'cocktail':
      return <Martini className="h-9 w-9 text-[#D4AF37]" aria-hidden="true" />;
    case 'party':
      return <Music className="h-9 w-9 text-[#D4AF37]" aria-hidden="true" />;
    case 'brunch':
      return <Wine className="h-9 w-9 text-[#D4AF37]" aria-hidden="true" />;
    case 'rooftop':
      return <Sparkles className="h-9 w-9 text-[#D4AF37]" aria-hidden="true" />;
    default:
      return (
        <UtensilsCrossed className="h-9 w-9 text-[#D4AF37]" aria-hidden="true" />
      );
  }
}

export function MiyuPhoto({
  photo,
  className = '',
  aspectClass = 'aspect-[4/3]',
  priority = false,
}: MiyuPhotoProps) {
  const [hasError, setHasError] = useState(false);
  const showImage = Boolean(photo.src) && !hasError;

  return (
    <div
      className={`relative overflow-hidden bg-[#07211E] ${aspectClass} ${className}`}
    >
      {showImage ? (
        <img
          src={photo.src}
          alt={photo.alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          style={{ objectPosition: photo.objectPosition ?? '50% 50%' }}
          className={`h-full w-full object-cover transition-transform duration-500 ease-out ${photo.scaleClass ?? ''}`}
        />
      ) : (
        <div
          aria-label={photo.alt}
          className="miyu-waves-bg relative flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0E3A34] via-[#0B2E2A] to-[#061A17] p-6 text-center"
        >
          <div
            aria-hidden="true"
            className="miyu-waves-overlay pointer-events-none absolute inset-0 opacity-45"
          />
          <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-[#C9A86A]/45 bg-[#07211E]/90 shadow-[0_0_24px_rgba(212,175,55,0.12)]">
            {renderVariantArtwork(photo.visualVariant)}
          </div>
          <p className="relative z-10 max-w-[230px] font-display text-sm font-medium leading-snug text-[#F7F4EC]/90">
            {photo.caption ?? photo.alt}
          </p>
        </div>
      )}
    </div>
  );
}

export default MiyuPhoto;

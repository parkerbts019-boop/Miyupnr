import { useState } from 'react';
import type { PhotoCrop } from '../data/miyuData';
import MiyuBrandLogo from './MiyuBrandLogo';

interface MiyuPhotoProps {
  photo: PhotoCrop;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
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
          className="miyu-waves-bg relative flex h-full w-full flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-[#0B2E2A] to-[#07211E] p-5 text-center"
        >
          <div
            aria-hidden="true"
            className="miyu-waves-overlay pointer-events-none absolute inset-0 opacity-50"
          />
          <div className="relative z-10 flex flex-col items-center gap-2">
            <MiyuBrandLogo variant="footer" />
            <span className="text-[11px] font-medium tracking-[0.18em] text-[#C9A86A]/85 uppercase">
              Pointe-Noire
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default MiyuPhoto;

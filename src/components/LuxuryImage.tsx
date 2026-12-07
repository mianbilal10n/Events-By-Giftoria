import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface LuxuryImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
  fallbackTitle?: string;
}

/**
 * Resilient luxury image wrapper with:
 * - Blur-up transition placeholder
 * - Native lazy loading (unless eager for hero)
 * - referrerPolicy="no-referrer"
 * - Styled architectural fallback container if an image fails to load
 */
export function LuxuryImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  eager = false,
  fallbackTitle,
}: LuxuryImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#171215] ${className}`}>
      {/* Warm champagne-noir shimmer placeholder while image decodes */}
      {!loaded && !failed && (
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#1B1418] via-[#2A1720] to-[#0E0B0D] animate-pulse"
          aria-hidden="true"
        />
      )}

      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover transition-all duration-700 ease-out ${
            loaded ? 'opacity-100 blur-0 scale-100' : 'opacity-0 blur-md scale-105'
          } ${imgClassName}`}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#2B0D18] via-[#171215] to-[#0E0B0D] border border-[#E3C98F]/20">
          <Sparkles className="w-6 h-6 text-[#E3C98F]/70 mb-2" />
          <span className="font-display text-sm text-[#E3C98F]">
            {fallbackTitle || 'Events By Giftoria'}
          </span>
        </div>
      )}
    </div>
  );
}

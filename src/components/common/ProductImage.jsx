import { useEffect, useState } from 'react';
import { FALLBACK_IMAGE } from '../../data/products';

/**
 * Displays product bottle imagery cleanly with `object-contain` so bottles
 * are never cropped, plus multi-step fallback if a remote CDN fails to load.
 */
export default function ProductImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  containerClassName = '',
}) {
  const [currentSrc, setCurrentSrc] = useState(src || fallbackSrc || FALLBACK_IMAGE);

  useEffect(() => {
    setCurrentSrc(src || fallbackSrc || FALLBACK_IMAGE);
  }, [src, fallbackSrc]);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    } else if (currentSrc !== FALLBACK_IMAGE) {
      setCurrentSrc(FALLBACK_IMAGE);
    }
  };

  return (
    <div
      className={`flex items-center justify-center bg-neutral-100 overflow-hidden ${containerClassName}`}
    >
      <img
        src={currentSrc}
        alt={alt}
        loading="lazy"
        onError={handleError}
        className={`w-full h-full object-contain p-4 transition-transform duration-500 ${className}`}
      />
    </div>
  );
}

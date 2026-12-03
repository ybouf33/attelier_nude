import { useState } from 'react';
import { Flower2 } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  fallbackLabel?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  fallbackLabel = 'Atelier Nude',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#2B3123] via-[#1C2017] to-[#3A432F] text-[#EFECE4]/75 p-6 text-center ${className}`}
      >
        <Flower2 className="w-6 h-6 opacity-60" strokeWidth={1.25} />
        <span className="font-serif italic text-base tracking-wide">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{ objectPosition }}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}

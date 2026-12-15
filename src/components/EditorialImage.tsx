import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
}

export default function EditorialImage({
  src,
  alt,
  className = '',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`w-full h-full bg-studio flex flex-col items-center justify-center p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-display text-xs tracking-[0.22em] text-gold uppercase">
          Daniel Clothings
        </span>
        <span className="text-xs text-muted mt-1">{alt}</span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-studio">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    </div>
  );
}

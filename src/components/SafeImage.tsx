import { useState } from 'react';
import { Hammer } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EEECE6] border border-[#E6E3DC] text-[#242424] p-6 text-center ${className}`}
      >
        <div className="w-11 h-11 rounded-md bg-white border border-[#E6E3DC] flex items-center justify-center mb-3 text-[#244B3B]">
          <Hammer className="w-5 h-5" strokeWidth={1.75} />
        </div>
        <p className="text-sm font-medium text-[#242424] max-w-xs">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

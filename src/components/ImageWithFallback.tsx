import { useState } from 'react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-4 bg-gradient-to-b from-[#1A1C1D] to-[#111212] p-6 text-center"
      >
        <svg
          width="56"
          height="56"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="text-[#C6C8C7]/70"
        >
          <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="1" />
          <circle cx="32" cy="32" r="18" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.45" />
          <line x1="32" y1="14" x2="32" y2="17" stroke="currentColor" strokeWidth="1" />
          <line x1="32" y1="47" x2="32" y2="50" stroke="currentColor" strokeWidth="1" />
          <line x1="14" y1="32" x2="17" y2="32" stroke="currentColor" strokeWidth="1" />
          <line x1="47" y1="32" x2="50" y2="32" stroke="currentColor" strokeWidth="1" />
          <line x1="32" y1="32" x2="32" y2="20" stroke="currentColor" strokeWidth="1.2" />
          <line x1="32" y1="32" x2="41" y2="36" stroke="currentColor" strokeWidth="1" />
          <circle cx="32" cy="32" r="1.5" fill="currentColor" />
        </svg>
        <span className="horologue-wordmark text-xs uppercase text-[#C6C8C7]/80">
          {fallbackLabel || 'HOROLOGUE'}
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
      className={className}
      loading="lazy"
    />
  );
}

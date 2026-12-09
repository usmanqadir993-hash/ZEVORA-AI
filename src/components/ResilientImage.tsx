import { useState } from 'react';
import { Layers } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  objectPosition?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  objectPosition = 'center center',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#141519] via-[#1B1D23] to-[#0A0A0B] border border-[#2A2D36] text-center p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-10 h-10 flex items-center justify-center border border-[#C8A45D]/40 text-[#C8A45D] mb-3">
          <Layers className="w-5 h-5" />
        </div>
        <span className="font-display text-lg text-[#F5F1E8] tracking-wide">
          {fallbackTitle || 'ZEVORA Studio Showcase'}
        </span>
        <span className="text-xs text-[#BEB7A8] mt-1">Visual Preview</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      style={{ objectPosition }}
      className={className}
    />
  );
}

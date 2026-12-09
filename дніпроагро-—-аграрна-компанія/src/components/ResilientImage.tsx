import React, { useState } from 'react';
import { Wheat } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1B4332] via-[#23533F] to-[#122E22] text-[#E9C46A] p-6 select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <Wheat className="w-10 h-10 mb-3 opacity-85" strokeWidth={1.5} />
        {fallbackTitle && (
          <span className="text-sm font-medium text-white/90 text-center max-w-xs">
            {fallbackTitle}
          </span>
        )}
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
};

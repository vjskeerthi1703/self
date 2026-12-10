import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  width?: number;
  height?: number;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'GORGEOUS Editorial',
  loading = 'lazy',
  fetchPriority,
  width,
  height,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full items-center justify-center bg-[#FFFFFF] border border-[#708050]/20 p-6 text-center"
      >
        <div className="space-y-2">
          <div className="mx-auto h-[2px] w-10 bg-[#F08070]" />
          <p className="font-editorial text-lg italic text-[#708050]">{fallbackLabel}</p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

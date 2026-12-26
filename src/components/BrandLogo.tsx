import React from 'react';

interface BrandLogoProps {
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  showTagline = false,
  size = 'md',
  className = '',
}) => {
  const textSize =
    size === 'sm'
      ? 'text-xl tracking-[0.28em]'
      : size === 'lg'
        ? 'text-3xl sm:text-4xl tracking-[0.34em]'
        : 'text-2xl tracking-[0.3em]';

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <div className="flex items-center gap-2.5">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-[#C6A66B] shrink-0"
        >
          <rect
            x="4.5"
            y="4.5"
            width="15"
            height="15"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <rect
            x="8"
            y="8"
            width="8"
            height="8"
            rx="0.75"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
        <span
          className={`font-serif-editorial font-medium uppercase text-[#292929] leading-none ${textSize}`}
        >
          AURELLE
        </span>
      </div>
      {showTagline && (
        <span className="mt-1.5 text-[10px] uppercase tracking-[0.28em] text-[#292929]/70">
          Elegance, Beyond Time.
        </span>
      )}
    </div>
  );
};

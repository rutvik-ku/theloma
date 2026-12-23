import React from 'react';

interface LomaLogoProps {
  tone?: 'light' | 'dark' | 'bronze';
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

export const LomaLogo: React.FC<LomaLogoProps> = ({
  tone = 'dark',
  size = 'md',
  showText = true,
  className = '',
}) => {
  const strokeColor =
    tone === 'light'
      ? '#F7F1E8'
      : tone === 'bronze'
      ? '#D7B48A'
      : '#241F1C';

  const wordmarkClass =
    tone === 'light'
      ? 'text-ink-cream'
      : tone === 'bronze'
      ? 'text-bronze-light'
      : 'text-ink-dark';

  const subtitleClass =
    tone === 'light'
      ? 'text-ink-cream/75'
      : tone === 'bronze'
      ? 'text-bronze-light/75'
      : 'text-ink-muted';

  const emblemDims =
    size === 'sm' ? 'h-[38px] w-[38px]' : size === 'lg' ? 'h-[57px] w-[57px]' : 'h-[47px] w-[47px]';

  const wordmarkSize =
    size === 'sm'
      ? 'text-[13px] tracking-[0.26em]'
      : size === 'lg'
      ? 'text-[17.5px] tracking-[0.30em]'
      : 'text-[14.5px] tracking-[0.28em]';

  const subtitleSize =
    size === 'sm'
      ? 'text-[8.25px] tracking-[0.32em]'
      : size === 'lg'
      ? 'text-[10px] tracking-[0.36em]'
      : 'text-[8.8px] tracking-[0.34em]';

  return (
    <span className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${emblemDims} shrink-0`}
        aria-hidden="true"
      >
        <circle cx="32" cy="32" r="28.5" stroke={strokeColor} strokeWidth="1.5" />
        <path
          d="M21 44.5C20.6 34.4 26.8 22.4 42.2 18.8C41.8 33.8 33.8 42.1 21 44.5Z"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M21 44.5C27.2 36.2 33.2 28.4 42.2 18.8"
          stroke={strokeColor}
          strokeWidth="1.15"
          strokeLinecap="round"
        />
      </svg>

      {showText && (
        <span className="flex flex-col leading-none">
          <span className={`font-wordmark font-light uppercase ${wordmarkSize} ${wordmarkClass}`}>
            THE LOMA
          </span>
          <span
            className={`font-wordmark font-light uppercase mt-1 ${subtitleSize} ${subtitleClass}`}
          >
            CAFE &amp; KITCHEN
          </span>
        </span>
      )}
    </span>
  );
};

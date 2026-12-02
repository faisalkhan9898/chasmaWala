import React from 'react';

export const CWMonogram = ({ className = 'w-12 h-6', color = 'currentColor' }) => (
  <svg
    viewBox="0 0 240 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Left temple stub */}
    <path d="M18 48 H37" stroke={color} strokeWidth="10" strokeLinecap="butt" />

    {/* Left round lens rim (open on right side to integrate with W) */}
    <path
      d="M99 24 A36 36 0 1 0 99 76"
      stroke={color}
      strokeWidth="10.5"
      strokeLinecap="butt"
    />

    {/* Inner C inside left lens */}
    <path
      d="M87 38 A18 18 0 1 0 87 62"
      stroke={color}
      strokeWidth="9.5"
      strokeLinecap="butt"
    />

    {/* W bridge connecting into the right lens outer rim */}
    <path
      d="M101 33 L117 72 L132 32 A36 36 0 1 1 135 72"
      stroke={color}
      strokeWidth="10.5"
      strokeLinecap="butt"
      strokeLinejoin="miter"
    />

    {/* Second V of the W nestled inside the right lens */}
    <path
      d="M135 48 L149 71 L165 32"
      stroke={color}
      strokeWidth="10"
      strokeLinecap="butt"
      strokeLinejoin="round"
    />

    {/* Right temple stub */}
    <path d="M203 48 H222" stroke={color} strokeWidth="10" strokeLinecap="butt" />
  </svg>
);

const BrandLogo = ({
  variant = 'dark', // 'dark' (for white/light bg) | 'light' (for dark bg)
  layout = 'horizontal', // 'horizontal' (navbar) | 'stacked' (footer, login, card)
  showSubtext = true,
  className = ''
}) => {
  const isLight = variant === 'light';
  const markColor = isLight ? '#E6E2DC' : '#141414';
  const titleColor = isLight ? 'text-[#EAE6DF]' : 'text-[#141414]';
  const subColor = isLight ? 'text-[#C8C2B8]' : 'text-stone-500';

  if (layout === 'stacked') {
    return (
      <div className={`inline-flex flex-col items-center select-none ${className}`}>
        <CWMonogram className="w-24 sm:w-28 h-auto mb-1" color={markColor} />
        <span
          className={`font-sans font-extrabold tracking-tight text-2xl sm:text-3xl leading-none ${titleColor}`}
        >
          ChashmaWala
        </span>
        {showSubtext && (
          <span
            className={`text-[10px] sm:text-[11px] font-bold tracking-[0.22em] uppercase mt-1.5 ${subColor}`}
          >
            BY SAI OPTICAL
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center space-x-2 sm:space-x-2.5 select-none ${className}`}>
      <div
        className={`flex items-center justify-center rounded-xl px-1.5 py-1 transition-colors shrink-0 ${
          isLight
            ? 'bg-white/10 border border-white/15'
            : 'bg-[#141414] text-[#EAE6DF] shadow-xs'
        }`}
      >
        <CWMonogram
          className="w-9 sm:w-12 h-auto"
          color={isLight ? '#EAE6DF' : '#EAE6DF'}
        />
      </div>
      <div className="flex flex-col min-w-0">
        <span
          className={`font-sans font-extrabold tracking-tight text-lg sm:text-xl leading-none truncate ${titleColor}`}
        >
          ChashmaWala
        </span>
        {showSubtext && (
          <span
            className={`text-[8px] sm:text-[9px] font-bold tracking-[0.22em] uppercase mt-0.5 truncate ${subColor}`}
          >
            BY SAI OPTICAL
          </span>
        )}
      </div>
    </div>
  );
};

export default BrandLogo;

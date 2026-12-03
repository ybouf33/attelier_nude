interface NudeEmblemProps {
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function NudeEmblem({
  tone = 'light',
  size = 'sm',
  className = '',
}: NudeEmblemProps) {
  const strokeColor = tone === 'light' ? '#EFECE4' : '#1A1E15';
  const textColor = tone === 'light' ? 'text-[#EFECE4]' : 'text-[#1A1E15]';

  const dimensions =
    size === 'lg'
      ? 'w-44 h-24'
      : size === 'md'
        ? 'w-32 h-18'
        : 'w-20 h-11';

  const mainTextSize =
    size === 'lg'
      ? 'text-[1.75rem] tracking-[0.22em]'
      : size === 'md'
        ? 'text-lg tracking-[0.18em]'
        : 'text-xs tracking-[0.16em]';

  const subTextSize =
    size === 'lg'
      ? 'text-[9px] tracking-[0.26em]'
      : size === 'md'
        ? 'text-[7px] tracking-[0.22em]'
        : 'text-[5.5px] tracking-[0.2em]';

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${dimensions} ${textColor} ${className}`}
    >
      <svg
        viewBox="0 0 160 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <ellipse
          cx="80"
          cy="45"
          rx="76"
          ry="41"
          stroke={strokeColor}
          strokeWidth="1.2"
          strokeOpacity="0.85"
        />
        <ellipse
          cx="80"
          cy="45"
          rx="71"
          ry="36"
          stroke={strokeColor}
          strokeWidth="0.6"
          strokeOpacity="0.45"
        />
      </svg>
      <div className="relative z-10 flex flex-col items-center justify-center leading-none text-center">
        <span className={`font-serif font-medium uppercase ${mainTextSize}`}>
          NUDE
        </span>
        <span
          className={`mt-1 font-sans uppercase opacity-80 whitespace-nowrap ${subTextSize}`}
        >
          — THE EXPERIENCE —
        </span>
      </div>
    </div>
  );
}

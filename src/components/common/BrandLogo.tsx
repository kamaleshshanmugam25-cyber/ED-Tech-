interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const textColor = tone === 'light' ? 'text-ivory' : 'text-ink';
  const subColor = tone === 'light' ? 'text-mutedDark' : 'text-mutedLight';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="32"
          height="32"
          rx="6"
          className={tone === 'light' ? 'fill-ivory' : 'fill-obsidian'}
        />
        <path
          d="M7.5 9.5L13.5 22.5L19.5 9.5"
          stroke="#1D5BFF"
          strokeWidth="2.8"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M19.5 22.5H24.5"
          stroke="#FF5A1F"
          strokeWidth="2.8"
          strokeLinecap="square"
        />
      </svg>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className={`font-display text-[15px] font-bold tracking-[0.14em] ${textColor}`}>
            VDRAT
          </span>
          <span className={`mt-0.5 font-mono text-[9px] uppercase tracking-[0.26em] ${subColor}`}>
            Academy
          </span>
        </span>
      )}
    </span>
  );
}

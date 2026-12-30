interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

<<<<<<< HEAD
export function BrandLogo({ tone = 'dark', compact = false }: BrandLogoProps) {
  // tone='dark' means dark text for white/light backgrounds; tone='light' means white text for dark backgrounds
  const textColor = tone === 'light' ? 'text-white' : 'text-ink';
  const subColor = tone === 'light' ? 'text-zinc-400' : 'text-body';
=======
export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const textColor = tone === 'light' ? 'text-ivory' : 'text-ink';
  const subColor = tone === 'light' ? 'text-mutedDark' : 'text-mutedLight';
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69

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
<<<<<<< HEAD
          rx="7"
          fill={tone === 'light' ? '#FFFFFF' : '#171717'}
        />
        <path
          d="M7.5 10L13.5 22.5L19.5 10"
          stroke={tone === 'light' ? '#2563EB' : '#FFFFFF'}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19.5 22.5H24.5"
          stroke="#2563EB"
          strokeWidth="2.8"
          strokeLinecap="round"
=======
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
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
        />
      </svg>
      {!compact && (
        <span className="flex flex-col leading-none">
<<<<<<< HEAD
          <span className={`font-display text-[15px] font-bold tracking-[0.12em] ${textColor}`}>
            Ed-Tech
          </span>
          <span className={`mt-0.5 font-mono text-[9px] uppercase tracking-[0.24em] ${subColor}`}>
=======
          <span className={`font-display text-[15px] font-bold tracking-[0.14em] ${textColor}`}>
            VDRAT
          </span>
          <span className={`mt-0.5 font-mono text-[9px] uppercase tracking-[0.26em] ${subColor}`}>
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
            Academy
          </span>
        </span>
      )}
    </span>
  );
}

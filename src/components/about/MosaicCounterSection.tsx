import { useEffect, useMemo, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';

// 10 distinct solid-filled micro-badge SVGs so the mosaic feels rich & varied
function SolidGlyph({ index, className }: { index: number; className?: string }) {
  const kind = index % 10;
  switch (kind) {
    case 0: // Code </>
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="4" />
          <path d="M9.5 9.2L6.8 12l2.7 2.8M14.5 9.2L17.2 12l-2.7 2.8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 1: // Graduation cap
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M12 4L2 9.5L12 15L22 9.5L12 4Z" />
          <path d="M6 12.6V16.8C6 18.6 8.7 20 12 20C15.3 20 18 18.6 18 16.8V12.6L12 15.9L6 12.6Z" />
        </svg>
      );
    case 2: // Laptop
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <rect x="4" y="5" width="16" height="11" rx="2" />
          <path d="M2 17.5C2 17.22 2.22 17 2.5 17H21.5C21.78 17 22 17.22 22 17.5V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V17.5Z" />
        </svg>
      );
    case 3: // Award ribbon
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <circle cx="12" cy="9.5" r="5.5" />
          <path d="M8.5 14L7 21L12 18.5L17 21L15.5 14" />
        </svg>
      );
    case 4: // Play lesson
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="4" />
          <path d="M10 9L15.5 12L10 15V9Z" fill="#FFFFFF" />
        </svg>
      );
    case 5: // Users / cohort
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <circle cx="9" cy="8.5" r="3.2" />
          <path d="M3 19c0-3 2.7-5 6-5s6 2 6 5H3Z" />
          <circle cx="16.5" cy="9.5" r="2.5" />
          <path d="M15.8 14.3c2.8.3 5.2 2.1 5.2 4.7h-4.5c0-1.9-.6-3.5-1.7-4.6.3-.1.6-.1 1-.1Z" />
        </svg>
      );
    case 6: // AI CPU chip
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <rect x="6" y="6" width="12" height="12" rx="2.5" />
          <rect x="9.5" y="9.5" width="5" height="5" rx="1" fill="#FFFFFF" />
          <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 7: // Shield verified
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M12 3L4.5 6.2V11.8C4.5 16.4 7.7 20.1 12 21.5C16.3 20.1 19.5 16.4 19.5 11.8V6.2L12 3Z" />
          <path d="M8.8 12.2L11 14.4L15.4 9.8" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 8: // Terminal prompt >_
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <rect x="2.5" y="4" width="19" height="16" rx="4" />
          <path d="M7.5 9.5L10.8 12L7.5 14.5M12.5 14.5H16.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    default: // Star achievement
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M12 3L14.7 8.5L20.8 9.4L16.4 13.7L17.4 19.8L12 16.9L6.6 19.8L7.6 13.7L3.2 9.4L9.3 8.5L12 3Z" />
        </svg>
      );
  }
}

// Deterministic pseudo-random icon picker so adjacent tiles stay richly varied
function pickBadgeIndex(r: number, c: number): number {
  const hash = Math.abs(Math.sin(r * 19.37 + c * 73.11) * 43758.5453);
  return Math.floor((hash - Math.floor(hash)) * 10);
}

// Smoothly curved, rounded 9x12 dot-matrix glyphs
const GLYPHS: Record<string, string[]> = {
  '5': [
    '011111110',
    '111111111',
    '111000000',
    '111000000',
    '111111100',
    '111111110',
    '000000111',
    '000000111',
    '000000111',
    '110000111',
    '011111110',
    '001111100',
  ],
  '1': [
    '000111000',
    '001111000',
    '011111000',
    '000111000',
    '000111000',
    '000111000',
    '000111000',
    '000111000',
    '000111000',
    '000111000',
    '011111110',
    '011111110',
  ],
  '0': [
    '001111100',
    '011111110',
    '111000111',
    '111000111',
    '111000111',
    '111000111',
    '111000111',
    '111000111',
    '111000111',
    '111000111',
    '011111110',
    '001111100',
  ],
  '3': [
    '001111100',
    '011111110',
    '110000111',
    '000000111',
    '001111110',
    '001111110',
    '000000111',
    '000000111',
    '000000111',
    '110000111',
    '011111110',
    '001111100',
  ],
  '+': [
    '0000000',
    '0000000',
    '0011100',
    '0011100',
    '1111111',
    '1111111',
    '1111111',
    '0011100',
    '0011100',
    '0000000',
    '0000000',
    '0000000',
  ],
};

interface MosaicPreset {
  key: 'community' | 'internships' | 'students' | 'projects';
  pill: string;
  text: string;
  target: number;
  caption: string;
  tooltip: string;
}

const PRESETS: MosaicPreset[] = [
  {
    key: 'community',
    pill: '5,000+ Learners Community',
    text: '5000+',
    target: 5000,
    caption: 'Learners taught and counting',
    tooltip: '1 of 5,000+ learners',
  },
  {
    key: 'internships',
    pill: '1,500+ Internship Participants',
    text: '1500+',
    target: 1500,
    caption: 'Internship participants mentored and counting',
    tooltip: '1 of 1,500+ interns',
  },
  {
    key: 'students',
    pill: '1,000+ Students Trained',
    text: '1000+',
    target: 1000,
    caption: 'Students trained across live programs and counting',
    tooltip: '1 of 1,000+ students',
  },
  {
    key: 'projects',
    pill: '30+ Projects Completed',
    text: '30+',
    target: 30,
    caption: 'Real-world technical projects built and counting',
    tooltip: '1 of 30+ projects',
  },
];

function isAccentCell(seed: number): boolean {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x) > 0.945;
}

export function MosaicCounterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const counterNumRef = useRef<HTMLSpanElement>(null);
  const [activeKey, setActiveKey] = useState<MosaicPreset['key']>('community');
  const [hoverPos, setHoverPos] = useState<{ r: number; c: number; idx: number } | null>(null);
  const active = PRESETS.find((p) => p.key === activeKey)!;

  const matrix = useMemo(() => {
    const chars = active.text.split('');
    const rowsCount = 12;
    const grid: boolean[][] = Array.from({ length: rowsCount }, () => []);

    chars.forEach((ch, ci) => {
      const glyph = GLYPHS[ch] || GLYPHS['0'];
      const width = glyph[0].length;
      for (let r = 0; r < rowsCount; r++) {
        const line = glyph[r] ?? '0'.repeat(width);
        for (let c = 0; c < width; c++) {
          grid[r].push(line[c] === '1');
        }
        if (ci < chars.length - 1) {
          grid[r].push(false, false);
        }
      }
    });

    return grid;
  }, [active.text]);

  useEffect(() => {
    if (!sectionRef.current) return;
    if (prefersReducedMotion()) {
      if (counterNumRef.current) {
        counterNumRef.current.textContent = `${active.target.toLocaleString()}+`;
      }
      return;
    }

    const ctx = gsap.context(() => {
      // Animated numeric count-up synchronized with the mosaic wave reveal
      if (counterNumRef.current) {
        const obj = { val: 0 };
        counterNumRef.current.textContent = '0+';
        gsap.to(obj, {
          val: active.target,
          duration: 3.2,
          ease: 'power1.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            once: true,
          },
          onUpdate: () => {
            if (counterNumRef.current) {
              counterNumRef.current.textContent = `${Math.round(obj.val).toLocaleString()}+`;
            }
          },
        });
      }

      gsap.fromTo(
        '.js-mosaic-tile',
        { scale: 0.35, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.65,
          stagger: { amount: 1.8, from: 'start' },
          ease: 'power1.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [activeKey, active.target]);

  const colsCount = matrix[0]?.length ?? 1;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-y border-line bg-white py-16 text-ink sm:py-24"
    >
      <div className="editorial-container flex flex-col items-center text-center">
        {/* Metric pill switchers */}
        <div
          className="mb-10 flex flex-wrap items-center justify-center gap-2.5 sm:mb-14"
          role="tablist"
          aria-label="Academy milestones"
        >
          {PRESETS.map((preset) => {
            const isActive = preset.key === activeKey;
            return (
              <button
                key={preset.key}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => {
                  setActiveKey(preset.key);
                  setHoverPos(null);
                }}
                className={`inline-flex min-h-[38px] items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-all sm:text-[13px] ${
                  isActive
                    ? 'border-blue-200 bg-accentSoft text-ink shadow-soft'
                    : 'border-line bg-white text-body hover:border-ink/30 hover:text-ink'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isActive ? 'bg-accent' : 'bg-zinc-400'
                  }`}
                />
                <span>{preset.pill}</span>
              </button>
            );
          })}
        </div>

        {/* High-contrast solid-grey varied icon mosaic with proximity ripple hover */}
        <div
          className="relative mx-auto w-full max-w-[1080px] select-none px-0.5 sm:px-2"
          aria-label={active.pill}
          onMouseLeave={() => setHoverPos(null)}
        >
          <div
            className="mx-auto grid w-full items-center justify-items-center gap-[2px] sm:gap-[3px] md:gap-[3.5px]"
            style={{
              gridTemplateColumns: `repeat(${colsCount}, minmax(0, 1fr))`,
            }}
          >
            {matrix.map((row, rIdx) =>
              row.map((filled, cIdx) => {
                const idx = rIdx * colsCount + cIdx;
                if (!filled) {
                  return (
                    <span
                      key={`${rIdx}-${cIdx}`}
                      className="aspect-square w-full"
                      aria-hidden="true"
                    />
                  );
                }
                const accented = isAccentCell(idx + activeKey.length * 29);
                const isDirect = hoverPos?.idx === idx;
                const dist = hoverPos
                  ? Math.hypot(rIdx - hoverPos.r, cIdx - hoverPos.c)
                  : 99;

                // Smooth proximity wave: badges within 3.2 tiles lift, pop & tint blue
                const influence = dist <= 3.2 ? Math.max(0, 1 - dist / 3.2) : 0;
                const rippleStyle: React.CSSProperties =
                  influence > 0
                    ? {
                        transform: `scale(${(accented ? 1.1 : 1) + influence * 0.42}) translateY(${-influence * 4}px)`,
                        color: accented ? '#FFFFFF' : influence > 0.45 ? '#2563EB' : '#60A5FA',
                        zIndex: isDirect ? 30 : Math.round(10 + influence * 10),
                      }
                    : {};

                return (
                  <span
                    key={`${rIdx}-${cIdx}`}
                    aria-hidden="true"
                    onMouseEnter={() => setHoverPos({ r: rIdx, c: cIdx, idx })}
                    style={rippleStyle}
                    className={`js-mosaic-tile relative flex aspect-square w-full items-center justify-center rounded-full transition-[transform,color,background-color] duration-200 ease-out ${
                      accented
                        ? 'z-10 scale-110 bg-[#2563EB] p-[14%] text-white shadow-md ring-2 ring-white'
                        : 'text-[#A8B0BC]'
                    }`}
                  >
                    <SolidGlyph index={pickBadgeIndex(rIdx, cIdx)} className="h-[92%] w-[92%]" />
                    {isDirect && (
                      <span className="pointer-events-none absolute -top-9 left-1/2 z-40 hidden -translate-x-1/2 whitespace-nowrap rounded-full border border-line bg-white px-3 py-1 font-sans text-[11px] font-medium text-ink shadow-card sm:block">
                        {active.tooltip}
                      </span>
                    )}
                  </span>
                );
              })
            )}
          </div>
        </div>

        {/* Live animated counter readout + caption */}
        <div className="mt-10 flex flex-col items-center gap-1.5 sm:mt-12">
          <span
            ref={counterNumRef}
            className="font-display text-3xl font-bold tracking-[-0.03em] text-accent tabular-nums sm:text-4xl"
          >
            {active.target.toLocaleString()}+
          </span>
          <p className="font-display text-base font-medium text-ink sm:text-lg">
            {active.caption}
          </p>
        </div>

        <button
          type="button"
          onClick={() => document.querySelector('#playground')?.scrollIntoView({ behavior: 'smooth' })}
          aria-label="Scroll to interactive playground"
          className="mt-5 inline-flex h-11 w-7 items-start justify-center rounded-full border-2 border-zinc-300 pt-2 transition-colors hover:border-accent"
        >
          <span className="h-2 w-1 animate-bounce rounded-full bg-zinc-400" />
        </button>
      </div>
    </section>
  );
}

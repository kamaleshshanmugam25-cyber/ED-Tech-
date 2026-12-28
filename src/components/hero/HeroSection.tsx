import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { EASE_EDITORIAL, gsap, prefersReducedMotion } from '../../animations/gsapConfig';
import { MagneticButton } from '../common/MagneticButton';
import heroStudio from '../../assets/hero-studio.jpg';

const HEADLINE_LINES = ['LEARN TODAY.', 'BUILD TOMORROW.', 'LEAD THE FUTURE.'];

interface HeroSectionProps {
  ready: boolean;
}

export function HeroSection({ ready }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready || !sectionRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: EASE_EDITORIAL } });

      tl.fromTo(
        '.hero-char',
        { yPercent: 115, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.018 }
      )
        .fromTo(
          '.hero-fade',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.09 },
          '-=0.52'
        )
        .fromTo(
          '.hero-image-mask',
          { clipPath: 'inset(14% 0% 0% 0%)', scale: 1.08 },
          { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.15 },
          '-=0.75'
        );

      // Subtle parallax scrub on hero media (desktop)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        if (mediaRef.current) {
          gsap.to(mediaRef.current, {
            yPercent: 10,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-obsidian pt-[96px] text-ivory sm:pt-[112px]"
    >
      {/* Subtle architectural grid backdrop */}
      <div className="hairline-grid-dark pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-[-8%] h-[420px] w-[420px] rounded-full bg-cobalt/[0.09] blur-[120px]"
      />

      <div className="editorial-container relative z-10 flex flex-1 flex-col justify-center pb-10 lg:pb-14">
        {/* Eyebrow row */}
        <div className="hero-fade mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5 sm:mb-8">
          <span className="eyebrow text-ivory/80">
            <span className="eyebrow-dot" />
            Practical Technology Education
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-mutedDark">
            AI · ML · Data Science · Full-Stack
          </span>
        </div>

        {/* Character-revealed editorial headline */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-8">
            <h1 className="font-display text-[clamp(2.65rem,7.2vw,6.4rem)] font-bold leading-[0.94] tracking-[-0.04em] text-ivory">
              {HEADLINE_LINES.map((line, lineIdx) => (
                <span key={line} className="block overflow-hidden pb-1">
                  {line.split('').map((ch, idx) => (
                    <span
                      key={`${lineIdx}-${idx}`}
                      className={`hero-char mask-char ${
                        lineIdx === 2 && idx >= 9 ? 'text-cobalt' : ''
                      }`}
                    >
                      {ch === ' ' ? '\u00A0' : ch}
                    </span>
                  ))}
                </span>
              ))}
            </h1>
          </div>

          <div className="hero-fade flex flex-col items-start gap-6 lg:col-span-4 lg:pb-3">
            <p className="max-w-md text-[15px] leading-relaxed text-ivory/75 sm:text-base">
              Transform your curiosity into real-world technical skills through practical learning,
              industry-oriented projects and career-focused training.
            </p>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <MagneticButton
                onClick={() => scrollTo('#courses')}
                className="w-full justify-center bg-cobalt px-6 py-3.5 text-sm font-medium text-white hover:bg-cobaltHover sm:w-auto"
              >
                Explore Programs
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton
                onClick={() => scrollTo('#contact')}
                className="w-full justify-center border border-white/25 bg-transparent px-6 py-3.5 text-sm font-medium text-ivory hover:border-ivory hover:bg-white/5 sm:w-auto"
              >
                Start Your Journey
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Large cinematic visual composition */}
        <div className="hero-image-mask relative mt-10 overflow-hidden border border-white/10 bg-charcoal sm:mt-12">
          <div ref={mediaRef} className="relative aspect-[16/10] w-full sm:aspect-[16/8.2] lg:aspect-[16/7.4]">
            <img
              src={heroStudio}
              alt="Software engineering students collaborating at a dark-mode workstation inside VDRAT Academy's studio environment"
              loading="eager"
              className="h-full w-full object-cover object-[center_30%]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-obsidian/15 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-4 sm:bottom-7 sm:left-7 sm:right-7">
              <div className="max-w-sm">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/75">
                  VDRAT Learning Studio
                </p>
                <p className="mt-1 font-display text-base font-medium text-ivory sm:text-xl">
                  Learn Technology. Build Real Projects. Become Industry Ready.
                </p>
              </div>
              <div className="hidden items-center gap-2 border border-white/20 bg-obsidian/75 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory backdrop-blur-sm sm:inline-flex">
                <Sparkles className="h-3.5 w-3.5 text-vermilion" />
                Project-First Curriculum
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator bar */}
      <div className="editorial-container relative z-10 flex items-center justify-between border-t border-white/10 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-mutedDark">
        <span>01 / Scroll to explore</span>
        <button
          type="button"
          onClick={() => scrollTo('#about')}
          className="inline-flex min-h-[36px] items-center gap-2 text-ivory/80 transition-colors hover:text-ivory"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </button>
      </div>
    </section>
  );
}

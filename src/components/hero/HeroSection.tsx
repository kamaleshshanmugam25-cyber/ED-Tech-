import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, Github, Linkedin, Youtube } from 'lucide-react';
import { EASE_EDITORIAL, gsap, isDesktopPointer, prefersReducedMotion } from '../../animations/gsapConfig';
import heroStudio from '../../assets/hero-studio.jpg';
import aboutWorkshop from '../../assets/about-workshop.jpg';
import courseAiMl from '../../assets/course-ai-ml.jpg';

const SLIDES = [
  {
    id: 'studio',
    image: heroStudio,
    alt: 'Students collaborating inside Ed-Tech Academy engineering studio',
    line1: 'ED-TECH',
    line2: 'ACADEMY',
    quote:
      '“Learn technology by building real systems, not just memorizing theory. Practical engineering starts here.”',
    author: '— Ed-Tech Academy',
    cta: 'VIEW PROGRAMS',
  },
  {
    id: 'workshop',
    image: aboutWorkshop,
    alt: 'Mentor guiding a collaborative architecture session at Ed-Tech Academy',
    line1: 'MENTOR',
    line2: 'SESSIONS',
    quote:
      '“Great engineers grow inside honest code reviews, collaborative sprints, and hands-on debugging.”',
    author: '— Studio Philosophy',
    cta: 'EXPLORE COURSES',
  },
  {
    id: 'aiml',
    image: courseAiMl,
    alt: 'Machine learning evaluation notebook and loss curves at Ed-Tech Academy',
    line1: 'BUILD',
    line2: 'FUTURE',
    quote:
      '“From Python fundamentals to AI, Machine Learning, and Full-Stack products ready for real teams.”',
    author: '— Cohort Standard',
    cta: 'START LEARNING',
  },
];

interface HeroSectionProps {
  ready: boolean;
}

export function HeroSection({ ready }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const sliceWrapRef = useRef<HTMLDivElement>(null);
  const [slideIdx, setSlideIdx] = useState(0);

  const slide = SLIDES[slideIdx];

  useEffect(() => {
    if (!ready || !sectionRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: EASE_EDITORIAL } });

      tl.fromTo(
        '.hero-blue-panel',
        { scaleX: 0 },
        { scaleX: 1, duration: 0.9, transformOrigin: 'right center' }
      )
        .fromTo(
          '.hero-serif-line',
          { yPercent: 112, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.1 },
          '-=0.55'
        )
        .fromTo(
          '.hero-meta-fade',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.08 },
          '-=0.5'
        );

      // Subtle scroll parallax on the diagonal sliced monochrome frame
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        gsap.to('.hero-slice-top', {
          x: -22,
          y: -14,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7,
          },
        });
        gsap.to('.hero-slice-mid', {
          x: 18,
          y: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sliceWrapRef.current || !isDesktopPointer() || prefersReducedMotion()) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    sliceWrapRef.current.style.transform = `translate3d(${x * 14}px, ${y * 8}px, 0)`;
  };

  const handleLeave = () => {
    if (!sliceWrapRef.current) return;
    sliceWrapRef.current.style.transform = 'translate3d(0, 0, 0)';
  };

  const nextSlide = () => {
    setSlideIdx((prev) => (prev + 1) % SLIDES.length);
  };

  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-white text-[#171717]"
    >
      {/* Right bold electric-blue vertical panel (32% width on desktop) */}
      <div
        aria-hidden="true"
        className="hero-blue-panel pointer-events-none absolute bottom-0 right-0 top-0 hidden w-[31%] bg-[#0044FF] lg:block"
      />
      {/* Mobile subtle top-right electric-blue accent band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-[#0044FF] lg:hidden"
      />

      {/* Overlapping Monochrome Sculptural Photo with Diagonal Slices */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center lg:justify-end lg:pr-[6%]">
        <div
          ref={sliceWrapRef}
          className="relative mt-auto h-[46vh] w-[92vw] max-w-[680px] transition-transform duration-300 ease-editorial sm:h-[54vh] lg:my-auto lg:h-[82vh] lg:w-[46vw] lg:max-w-[760px]"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full w-full"
            >
              {/* Slice 1 — Upper diagonal band */}
              <div
                className="hero-slice-top absolute inset-0 overflow-hidden drop-shadow-[0_18px_35px_rgba(0,0,0,0.22)]"
                style={{
                  clipPath: 'polygon(18% 0%, 96% 0%, 76% 42%, 6% 62%)',
                  transform: 'translate(-1.5%, -1%)',
                }}
              >
                <img
                  src={slide.image}
                  alt={slide.alt}
                  loading="eager"
                  className="h-full w-full object-cover object-center grayscale contrast-125"
                />
              </div>

              {/* Slice 2 — Center shifted diagonal band */}
              <div
                className="hero-slice-mid absolute inset-0 overflow-hidden drop-shadow-[0_22px_40px_rgba(0,0,0,0.24)]"
                style={{
                  clipPath: 'polygon(4% 63%, 82% 40%, 96% 74%, 14% 96%)',
                  transform: 'translate(2.5%, 1%)',
                }}
              >
                <img
                  src={slide.image}
                  alt=""
                  aria-hidden="true"
                  loading="eager"
                  className="h-full w-full object-cover object-center grayscale contrast-[1.35] brightness-95"
                />
              </div>

              {/* Slice 3 — Crisp diagonal bottom accent sliver */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{
                  clipPath: 'polygon(22% 95%, 94% 75%, 98% 100%, 34% 100%)',
                  transform: 'translate(-1%, 0%)',
                }}
              >
                <img
                  src={slide.image}
                  alt=""
                  aria-hidden="true"
                  loading="eager"
                  className="h-full w-full object-cover object-bottom grayscale contrast-125"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Top breathing space below floating capsule navbar */}
      <div className="h-[88px] shrink-0 sm:h-[96px]" />

      {/* Main Editorial Serif Headline + Quote on Left White Canvas */}
      <div className="editorial-container relative z-20 my-auto py-8 lg:py-0">
        <div className="max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1
                className="text-[clamp(3rem,7.2vw,6.2rem)] font-bold leading-[0.94] tracking-[-0.02em] text-[#111111]"
                style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
              >
                <span className="block overflow-hidden pb-1">
                  <span className="hero-serif-line inline-block">
                    <span className="text-[#0044FF]">{slide.line1[0]}</span>
                    {slide.line1.slice(1)}
                  </span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <span className="hero-serif-line inline-block">
                    {slide.line2}
                  </span>
                </span>
              </h1>

              {/* Editorial quote tucked neatly under headline */}
              <div className="hero-meta-fade mt-6 max-w-sm lg:ml-[14%]">
                <p className="text-[12px] leading-relaxed text-[#71717A] sm:text-[13px]">
                  {slide.quote}
                </p>
                <p className="mt-2 font-sans text-[11px] font-medium text-[#52525B]">
                  {slide.author}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Action Bar (socials left, sharp black CTA center-left, sharp black NEXT > right on blue panel) */}
      <div className="editorial-container relative z-20 pb-8 pt-6 sm:pb-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Bottom-left minimal social icons */}
          <div className="hero-meta-fade flex items-center gap-4 text-white lg:text-[#171717]">
            <a
              href="#contact"
              aria-label="LinkedIn"
              className="transition-opacity hover:opacity-65"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              aria-label="GitHub"
              className="transition-opacity hover:opacity-65"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              aria-label="YouTube"
              className="transition-opacity hover:opacity-65"
            >
              <Youtube className="h-4 w-4" />
            </a>
          </div>

          {/* Sharp rectangular black primary button */}
          <button
            type="button"
            onClick={() => scrollTo('#courses')}
            className="hero-meta-fade inline-flex min-h-[42px] items-center justify-center bg-[#171717] px-7 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#0044FF] lg:mr-auto lg:ml-[12%]"
          >
            {slide.cta}
          </button>

          {/* Bottom-right sharp black NEXT > button sitting cleanly over blue panel */}
          <button
            type="button"
            onClick={nextSlide}
            className="hero-meta-fade inline-flex min-h-[42px] items-center gap-2 bg-[#171717] px-6 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-black"
          >
            <span>Next</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
<<<<<<< HEAD
import { ArrowUpRight, Bug, Cpu, GitBranch, Users } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';
import { initSectionAnimations } from '../../animations/scrollAnimations';
import { SplitWords } from '../common/SplitWords';
import { MagneticButton } from '../common/MagneticButton';
import { SpotlightCard } from '../common/SpotlightCard';
import aboutWorkshop from '../../assets/about-workshop.jpg';

const BENTO_FEATURES = [
  {
    icon: Bug,
    title: 'Learn by Building & Debugging',
    text: 'Every sprint is designed to sharpen debugging instincts—because real engineering happens when systems fail and get fixed cleanly.',
    span: 'sm:col-span-2',
  },
  {
    icon: Users,
    title: 'Mentor Reviews',
    text: 'Direct code critiques and architectural guidance focused on clarity and correctness.',
    span: '',
  },
  {
    icon: GitBranch,
    title: 'Git Workflow',
    text: 'Practice structured commits, pull requests, and clean project documentation.',
    span: '',
  },
  {
    icon: Cpu,
    title: 'Modern AI-Ready Stack',
    text: 'Pair solid computer science fundamentals with contemporary AI, data, and full-stack tooling.',
    span: 'sm:col-span-2',
  },
];

const JOURNEY = [
  { step: '01', label: 'Discover', detail: 'Choose the track matched to your goals.' },
  { step: '02', label: 'Learn', detail: 'Build strong first-principles clarity.' },
  { step: '03', label: 'Practice', detail: 'Solve coding labs and debug edge cases.' },
  { step: '04', label: 'Build', detail: 'Ship documented, working real projects.' },
  { step: '05', label: 'Grow', detail: 'Advance with a verifiable engineering portfolio.' },
=======
import { ArrowUpRight } from 'lucide-react';
import { initSectionAnimations } from '../../animations/scrollAnimations';
import { SplitWords } from '../common/SplitWords';
import { MagneticButton } from '../common/MagneticButton';
import aboutWorkshop from '../../assets/about-workshop.jpg';

const JOURNEY = [
  { step: '01', label: 'Discover', detail: 'Find the track aligned with your curiosity and strengths.' },
  { step: '02', label: 'Learn', detail: 'Master core fundamentals with live, structured breakdowns.' },
  { step: '03', label: 'Practice', detail: 'Solve practical briefs and debug real-world edge cases.' },
  { step: '04', label: 'Build', detail: 'Ship documented software, data, or AI projects end-to-end.' },
  { step: '05', label: 'Grow', detail: 'Step forward with sharper skills and a verifiable portfolio.' },
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
];

export function AboutSection() {
  const ref = useRef<HTMLElement>(null);
<<<<<<< HEAD
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cleanup = initSectionAnimations(ref.current);
    if (!ref.current || !railRef.current || prefersReducedMotion()) return cleanup;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        railRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.js-journey-rail-wrap',
            start: 'top 78%',
            end: 'bottom 68%',
            scrub: 0.6,
          },
        }
      );
    }, ref);

    return () => {
      cleanup();
      ctx.revert();
    };
  }, []);

  return (
    <section id="about" ref={ref} className="relative overflow-hidden bg-surfaceAlt py-24 text-ink sm:py-28 lg:py-36">
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              02 / About Ed-Tech Academy
            </span>

            <SplitWords
              text="Education Should Go Beyond Theory."
              highlightWords={['Beyond', 'Theory']}
              highlightClassName="text-accent"
              className="mt-5 font-display text-[clamp(2.3rem,5vw,4.35rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ink"
            />

            <p data-reveal="up" className="mt-6 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
              Most learners spend months memorizing slides without ever shipping a working system.
              Ed-Tech Academy pairs concise technical instruction with practical execution, honest
              code reviews, and end-to-end project ownership.
            </p>

            {/* Clean white Bento grid on #F8FAFC background */}
            <div data-stagger-group className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {BENTO_FEATURES.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} data-stagger-item className={item.span}>
                    <SpotlightCard
                      tilt
                      className="h-full rounded-xl border border-line bg-white p-6 shadow-soft transition-colors hover:border-blue-200"
                    >
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accentSoft text-accent">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-5 font-display text-lg font-bold text-ink">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-body">{item.text}</p>
                    </SpotlightCard>
                  </div>
                );
              })}
            </div>

            {/* Self-drawing vertical scroll rail */}
            <div className="js-journey-rail-wrap relative mt-14 pl-8 sm:pl-10">
              <div className="absolute bottom-2 left-2.5 top-2 w-[2px] bg-line" />
              <div ref={railRef} className="absolute bottom-2 left-2.5 top-2 w-[2px] origin-top bg-accent" />
              <div className="space-y-6">
                {JOURNEY.map((j) => (
                  <div
                    key={j.step}
                    data-reveal="up"
                    className="relative flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-5"
                  >
                    <span className="absolute -left-[29px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-white sm:-left-[37px]" />
                    <span className="font-mono text-xs font-semibold text-accent">{j.step}</span>
                    <span className="w-24 shrink-0 font-display text-lg font-bold text-ink">
                      {j.label}
                    </span>
                    <span className="text-sm text-body">{j.detail}</span>
=======

  useEffect(() => initSectionAnimations(ref.current), []);

  return (
    <section
      id="about"
      ref={ref}
      className="relative overflow-hidden bg-ivory py-24 text-ink sm:py-28 lg:py-36"
    >
      <div className="hairline-grid-light pointer-events-none absolute inset-0" />
      <div className="editorial-container relative">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial column */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <span className="eyebrow text-mutedLight">
                <span className="eyebrow-dot" />
                02 / About VDRAT Academy
              </span>

              <SplitWords
                text="Education Should Go Beyond Theory."
                highlightWords={['Beyond', 'Theory']}
                highlightClassName="text-cobalt"
                className="mt-6 font-display text-[clamp(2.3rem,5vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ink"
              />

              <p
                data-reveal="up"
                data-delay="0.1"
                className="mt-7 max-w-xl text-base leading-relaxed text-mutedLight sm:text-lg"
              >
                Most learners spend months memorizing definitions without ever building a working
                system. VDRAT Academy exists to close that gap—combining clear technical
                instruction with hands-on implementation, honest code reviews, and real project
                accountability.
              </p>

              <p
                data-reveal="up"
                data-delay="0.16"
                className="mt-4 max-w-xl text-[15px] leading-relaxed text-mutedLight"
              >
                Every course and internship is engineered around what modern teams actually value:
                structured thinking, clean execution, collaboration, and the confidence to explain
                every decision behind your work.
              </p>

              <div data-reveal="up" data-delay="0.22" className="mt-9">
                <MagneticButton
                  onClick={() => document.querySelector('#courses')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-obsidian px-6 py-3.5 text-sm font-medium text-ivory hover:bg-cobalt"
                >
                  Explore Curriculum
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>

            {/* Learning Journey micro-manifesto */}
            <div data-stagger-group className="mt-14 border-t border-stoneLine pt-8">
              <div className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-mutedLight">
                Learning Trajectory
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {JOURNEY.map((item) => (
                  <div
                    key={item.step}
                    data-stagger-item
                    className="group flex items-start gap-4 border-b border-stoneLine/80 pb-4 transition-colors hover:border-cobalt"
                  >
                    <span className="font-mono text-xs font-medium text-vermilion">{item.step}</span>
                    <div>
                      <div className="font-display text-base font-semibold text-ink transition-colors group-hover:text-cobalt">
                        {item.label}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-mutedLight">{item.detail}</p>
                    </div>
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                  </div>
                ))}
              </div>
            </div>
          </div>

<<<<<<< HEAD
          {/* Right realistic photo */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div
                data-reveal="clip"
                className="overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-card"
              >
                <div className="aspect-[4/5] w-full overflow-hidden rounded-xl">
                  <img
                    src={aboutWorkshop}
                    alt="Mentor guiding students around a studio table with architecture sketches"
                    loading="lazy"
                    data-parallax="22"
                    className="h-[108%] w-full object-cover object-top"
                  />
                </div>
                <div className="flex items-center justify-between px-4 py-3.5">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink">
                    Collaborative Studio Format
                  </span>
                  <span className="rounded-full bg-accentSoft px-2.5 py-0.5 font-mono text-[10px] font-medium text-accent">
                    Mentor-Led
                  </span>
                </div>
              </div>

              <div className="mt-5 flex justify-end">
                <MagneticButton
                  onClick={() => document.querySelector('#courses')?.scrollIntoView({ behavior: 'smooth' })}
                  className="rounded-lg bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-accent"
                >
                  Explore Curriculum
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
=======
          {/* Right cinematic workshop photograph with parallax */}
          <div className="lg:col-span-6">
            <div
              data-reveal="clip"
              className="relative overflow-hidden border border-stoneLine bg-sand lg:sticky lg:top-28"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={aboutWorkshop}
                  alt="Students collaborating around an oak table while a mentor maps architecture on a glass board"
                  loading="lazy"
                  data-parallax="26"
                  className="h-[108%] w-full object-cover object-top"
                />
              </div>
              <div className="flex items-center justify-between border-t border-stoneLine bg-ivory px-5 py-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink">
                  Collaborative Studio Format
                </span>
                <span className="font-mono text-[11px] text-mutedLight">Mentor-led</span>
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

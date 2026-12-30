<<<<<<< HEAD
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { gsap, prefersReducedMotion, ScrollTrigger } from '../../animations/gsapConfig';
import { VisualPlate, type VisualVariant } from '../common/VisualPlate';

const STAGES: {
  key: string;
  number: string;
  word: string;
  headline: string;
  body: string;
  points: string[];
  visual: VisualVariant;
}[] = [
  {
    key: 'discover',
    number: '01',
    word: 'DISCOVER',
    headline: 'Identify your strongest direction in tech.',
    body: 'Start by mapping your curiosity across Python, AI, ML, Data Science, or Full-Stack Engineering so every hour you invest compounds in the right track.',
    points: ['Track clarity session', 'Baseline skill check', 'Personal learning roadmap'],
    visual: 'photo-workshop',
  },
  {
    key: 'learn',
    number: '02',
    word: 'LEARN',
    headline: 'Master core fundamentals without fluff.',
    body: 'Concise visual explanations, live walkthroughs, and structured reference notes turn complex engineering ideas into clear intuition.',
    points: ['Concept-first breakdowns', 'Live coding sessions', 'Debugging mindset'],
    visual: 'plate-code',
  },
  {
    key: 'build',
    number: '03',
    word: 'BUILD',
    headline: 'Turn theory into working, deployed systems.',
    body: 'Architect end-to-end projects with real inputs, input validation, Git hygiene, and mentor code reviews—never copy-paste toy snippets.',
    points: ['Real architecture briefs', 'Peer & mentor PR reviews', 'Deployment & README'],
    visual: 'photo-ai',
  },
  {
    key: 'achieve',
    number: '04',
    word: 'ACHIEVE',
    headline: 'Step forward with proof you can defend.',
    body: 'Graduate with documented capstone builds, sharper technical communication, verified completion records, and readiness for real engineering teams.',
    points: ['Portfolio curation', 'Demo walkthrough practice', 'Verified completion record'],
    visual: 'plate-summary',
  },
];

export function LearningSection() {
  const desktopRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (!desktopRef.current || prefersReducedMotion()) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      ScrollTrigger.create({
        trigger: desktopRef.current,
        start: 'top top',
        end: () => `+=${STAGES.length * 460}`,
        pin: true,
        scrub: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const idx = Math.min(STAGES.length - 1, Math.floor(self.progress * STAGES.length));
          setActiveIdx(idx);
        },
      });
    });

    return () => mm.revert();
  }, []);

  const current = STAGES[activeIdx];

  return (
    <section className="relative border-b border-line bg-surfaceAlt text-ink">
      {/* Desktop: Pinned 4-stage scroll storytelling */}
      <div ref={desktopRef} className="hidden min-h-screen items-center lg:flex">
        <div className="editorial-container py-16">
          <div className="mb-10 flex items-end justify-between border-b border-line pb-6">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                07 / Scroll Storytelling Journey
              </span>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.03em] text-ink xl:text-5xl">
                Discover. Learn. Build. <span className="text-accent">Achieve.</span>
              </h2>
            </div>
            <div className="rounded-full border border-line bg-white px-4 py-1.5 font-mono text-xs font-semibold tabular-nums text-accent">
              Stage {current.number} / 0{STAGES.length}
            </div>
          </div>

          <div className="grid grid-cols-12 items-center gap-12">
            <div className="col-span-5 space-y-2">
              {STAGES.map((stage, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={stage.key}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`flex w-full items-center justify-between border-b border-line py-5 text-left transition-all ${
                      active ? 'text-ink' : 'text-zinc-300 hover:text-zinc-500'
                    }`}
                  >
                    <div className="flex items-baseline gap-5">
                      <span className={`font-mono text-xs font-bold ${active ? 'text-accent' : 'text-zinc-300'}`}>
                        {stage.number}
                      </span>
                      <span className={`font-syne text-5xl font-extrabold tracking-[-0.04em] transition-transform ${active ? 'translate-x-2 text-ink' : ''}`}>
                        {stage.word}
                      </span>
                    </div>
                    <span className={`h-3 w-3 rounded-full ${active ? 'bg-accent' : 'bg-line'}`} />
                  </button>
                );
              })}

              <div className="pt-6">
                <div className="h-[3px] w-full overflow-hidden rounded-full bg-line">
                  <div
                    className="h-full rounded-full bg-accent transition-all duration-300"
                    style={{ width: `${((activeIdx + 1) / STAGES.length) * 100}%` }}
                  />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-body">{current.body}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {current.points.map((pt) => (
                    <span key={pt} className="rounded-md border border-line bg-white px-3 py-1 font-mono text-[10px] font-medium text-ink">
                      {pt}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-span-7">
              <div className="overflow-hidden rounded-2xl border border-line bg-white p-2.5 shadow-card">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-charcoalBg">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.key}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full"
                    >
                      <VisualPlate variant={current.visual} alt={`${current.word} — ${current.headline}`} />
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div className="flex items-center justify-between px-4 py-4">
                  <h3 className="font-display text-lg font-bold text-ink">{current.headline}</h3>
                  <span className="font-mono text-xs font-semibold text-accent">{current.word}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet: clean vertical stacked layout (never traps scroll) */}
      <div className="editorial-container py-20 lg:hidden">
        <span className="eyebrow">
          <span className="eyebrow-dot" />
          07 / Learning Journey
        </span>
        <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
          Discover. Learn. Build. <span className="text-accent">Achieve.</span>
        </h2>

        <div className="mt-10 space-y-6">
          {STAGES.map((stage) => (
            <article key={stage.key} className="overflow-hidden rounded-2xl border border-line bg-white shadow-soft">
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-line bg-charcoalBg">
                <VisualPlate variant={stage.visual} alt={`${stage.word} stage`} />
              </div>
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                  <span>{stage.number} / {stage.word}</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-ink">{stage.headline}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{stage.body}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {stage.points.map((pt) => (
                    <span key={pt} className="rounded-md border border-line bg-surfaceAlt px-2.5 py-1 font-mono text-[10px] text-ink">
                      {pt}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
=======
import { useState } from 'react';
import { motion } from 'framer-motion';
import { LEARNING_STAGES } from '../../data/content';

export function LearningSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = LEARNING_STAGES[activeIdx];

  return (
    <section className="relative overflow-hidden border-y border-stoneLine bg-sand py-24 text-ink sm:py-28 lg:py-36">
      <div className="hairline-grid-light pointer-events-none absolute inset-0" />
      <div className="editorial-container relative">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-stoneLine pb-8 lg:flex-row lg:items-end">
          <div>
            <span className="eyebrow text-mutedLight">
              <span className="eyebrow-dot" />
              07 / Learning Experience
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
              Learn. Practice. Build. Repeat.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-mutedLight">
            A disciplined feedback loop that transforms passive curiosity into repeatable
            engineering judgment.
          </p>
        </div>

        {/* Campaign-style interactive typographic stage selector */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col lg:col-span-7">
            {LEARNING_STAGES.map((stage, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={stage.key}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`group flex min-h-[76px] items-center justify-between border-b border-stoneLine py-4 text-left transition-colors sm:py-6 ${
                    active ? 'text-ink' : 'text-ink/25 hover:text-ink/60'
                  }`}
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span
                      className={`font-mono text-xs font-medium ${
                        active ? 'text-vermilion' : 'text-mutedLight/50'
                      }`}
                    >
                      {stage.number}
                    </span>
                    <span className="font-syne text-4xl font-extrabold tracking-[-0.04em] sm:text-6xl lg:text-7xl">
                      {stage.word}
                    </span>
                  </div>
                  <span
                    className={`h-3 w-3 rounded-full transition-colors ${
                      active ? 'bg-cobalt' : 'bg-stoneLine group-hover:bg-ink/40'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            <motion.div
              key={current.key}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="border border-stoneLine bg-ivory p-7 sm:p-10"
            >
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-cobalt">
                <span>Stage {current.number}</span>
                <span>{current.word}</span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold leading-tight text-ink sm:text-3xl">
                {current.headline}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-mutedLight sm:text-base">
                {current.body}
              </p>
              <ul className="mt-7 space-y-3 border-t border-stoneLine pt-6">
                {current.points.map((point) => (
                  <li key={point} className="flex items-center gap-3 font-mono text-xs text-ink">
                    <span className="h-1.5 w-1.5 shrink-0 bg-vermilion" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
        </div>
      </div>
    </section>
  );
}

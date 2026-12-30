import { useEffect, useRef } from 'react';
import { Check, X } from 'lucide-react';
import { initSectionAnimations } from '../../animations/scrollAnimations';

const TRADITIONAL = [
  'Long passive lecture slides with minimal live coding',
  'Copy-paste exercises disconnected from real engineering problems',
  'No structured code reviews or architecture feedback',
  'Outdated curriculum ignoring modern AI workflows',
  'Certificates with nothing deployed to inspect',
];

const EDTECH_WAY = [
  'Hands-on build sessions and live walkthroughs from week one',
  'Debugging-first labs where real errors build sharp instincts',
  'Direct mentor PR critiques on clarity, structure, and logic',
  'Modern Python, AI, ML, Data Science & Full-Stack tracks',
  'Documented capstone projects you can run and defend',
];

export function ComparisonSection() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => initSectionAnimations(ref.current), []);

  return (
    <section ref={ref} className="relative bg-surface py-24 text-ink sm:py-28 lg:py-32">
      <div className="editorial-container">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="eyebrow-pill">
            <span className="eyebrow-dot" />
            Why Choose Studio Learning
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
            Conventional Coaching vs. <span className="text-accent">Ed-Tech Academy</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-body sm:text-base">
            The difference between finishing a syllabus and becoming someone a team trusts to build.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div data-reveal="up" className="rounded-xl border border-line bg-surfaceAlt p-7 sm:p-9">
            <div className="flex items-center justify-between border-b border-line pb-4">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-body">
                Conventional Way
              </span>
              <span className="rounded-full bg-white px-3 py-1 font-mono text-[10px] text-body border border-line">
                Passive
              </span>
            </div>
            <ul className="mt-6 space-y-4">
              {TRADITIONAL.map((item) => (
                <li key={item} className="flex items-start gap-3.5 text-sm text-body sm:text-[15px]">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-zinc-200 text-zinc-600">
                    <X className="h-3 w-3" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            data-reveal="up"
            data-delay="0.1"
            className="rounded-xl border border-blue-200 bg-accentSoft/60 p-7 shadow-soft sm:p-9"
          >
            <div className="flex items-center justify-between border-b border-blue-200/70 pb-4">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                Ed-Tech Academy
              </span>
              <span className="rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-medium text-white">
                Builder-First
              </span>
            </div>
            <ul className="mt-6 space-y-4">
              {EDTECH_WAY.map((item) => (
                <li key={item} className="flex items-start gap-3.5 text-sm text-ink sm:text-[15px]">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

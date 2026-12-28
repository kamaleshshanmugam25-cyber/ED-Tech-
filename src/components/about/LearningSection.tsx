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
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/content';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-surface py-24 text-ink sm:py-28 lg:py-32">
      <div className="editorial-container grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            10 / FAQ
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold leading-[1.02] tracking-[-0.03em] text-ink sm:text-5xl">
            Questions, <span className="text-accent">Answered.</span>
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-body">
            Key details on courses, internships, eligibility, duration, projects, certificates,
            enrolment, and mentor support.
          </p>
        </div>

        <div className="space-y-3 lg:col-span-8">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-xl border transition-colors ${
                  isOpen ? 'border-blue-200 bg-accentSoft/40' : 'border-line bg-white hover:border-zinc-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-[70px] w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-5">
                    <span className="w-24 shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                      {item.category}
                    </span>
                    <span className="font-display text-base font-semibold text-ink sm:text-lg">
                      {item.question}
                    </span>
                  </div>
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isOpen ? 'border-accent bg-accent text-white' : 'border-line bg-surfaceAlt text-ink'
                    }`}
                  >
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-6 text-sm leading-relaxed text-body sm:pl-[140px] sm:pr-6 sm:text-[15px]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

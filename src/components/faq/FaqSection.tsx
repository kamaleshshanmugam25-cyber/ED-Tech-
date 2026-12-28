import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/content';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-charcoal py-24 text-ivory sm:py-28 lg:py-32">
      <div className="editorial-container grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="eyebrow text-mutedDark">
            <span className="eyebrow-dot" />
            11 / FAQ
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold leading-[1.02] tracking-[-0.03em] sm:text-5xl">
            Questions, Answered Clearly.
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-mutedDark">
            Key details on courses, internships, eligibility, duration, projects, certificates,
            enrolment, and mentor support.
          </p>
        </div>

        <div className="border-t border-slateLine lg:col-span-8">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="border-b border-slateLine">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-[72px] w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-5">
                    <span className="w-24 shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-vermilion">
                      {item.category}
                    </span>
                    <span className="font-display text-lg font-semibold text-ivory sm:text-xl">
                      {item.question}
                    </span>
                  </div>
                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center border transition-colors ${
                      isOpen
                        ? 'border-cobalt bg-cobalt text-white'
                        : 'border-slateLine text-ivory/80'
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
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-sm leading-relaxed text-mutedDark sm:pl-[116px] sm:text-base">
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

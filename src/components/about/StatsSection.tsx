import { useEffect, useRef } from 'react';
import type { AcademyStat } from '../../types';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';

interface StatsSectionProps {
  stats: AcademyStat[];
}

/* Occasional full-width dark charcoal contrast section */
export function StatsSection({ stats }: StatsSectionProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.js-stat-counter').forEach((el) => {
        const target = Number(el.dataset.target ?? 0);
        if (target <= 0) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 3.0,
          ease: 'power1.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = Math.round(obj.val).toLocaleString();
          },
        });
      });
    }, ref);

    return () => ctx.revert();
  }, [stats]);

  const hasPlaceholders = stats.some((s) => s.is_placeholder);

  return (
    <section ref={ref} className="relative bg-charcoalBg py-20 text-white sm:py-24">
      <div className="hairline-grid-dark pointer-events-none absolute inset-0" />
      <div className="editorial-container relative">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow-dark">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              03 / Academy Snapshot
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Transparent Metrics, Editable Live.
            </h2>
          </div>
          {hasPlaceholders && (
            <p className="max-w-sm border-l-2 border-accent pl-3 font-mono text-[11px] leading-relaxed text-charcoalMuted">
              Items labeled &ldquo;Editable&rdquo; await verified academy records and update from{' '}
              <span className="text-blue-400">/admin</span>.
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-charcoalLine bg-charcoalLine sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <div key={stat.key} className="flex flex-col justify-between bg-charcoalBg p-7 sm:p-9">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-charcoalMuted">
                <span>0{idx + 1}</span>
                {stat.is_placeholder ? (
                  <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 text-[9px] text-blue-300">
                    Editable
                  </span>
                ) : (
                  <span className="rounded-full bg-accent/20 px-2.5 py-0.5 text-[9px] text-blue-300">
                    Verified
                  </span>
                )}
              </div>

              <div className="my-8 font-display text-5xl font-bold tracking-[-0.04em] tabular-nums sm:text-6xl">
                {stat.is_placeholder && stat.value === 0 ? (
                  <span className="text-white/30">—</span>
                ) : (
                  <>
                    <span className="js-stat-counter text-white" data-target={stat.value}>
                      {stat.value.toLocaleString()}
                    </span>
                    <span className="text-blue-400">{stat.suffix}</span>
                  </>
                )}
              </div>

              <div>
                <div className="font-display text-base font-semibold text-white">{stat.label}</div>
                <p className="mt-1 font-mono text-[11px] text-charcoalMuted">{stat.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

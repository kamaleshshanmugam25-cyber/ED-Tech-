import { useEffect, useRef } from 'react';
import type { AcademyStat } from '../../types';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';

interface StatsSectionProps {
  stats: AcademyStat[];
}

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
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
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
    <section ref={ref} className="relative border-y border-white/10 bg-obsidian py-20 text-ivory sm:py-24">
      <div className="editorial-container">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow text-mutedDark">
              <span className="eyebrow-dot" />
              03 / Academy Snapshot
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
              Built for Transparent Progress.
            </h2>
          </div>
          {hasPlaceholders && (
            <p className="max-w-sm border-l-2 border-vermilion pl-3 font-mono text-[11px] leading-relaxed text-mutedDark">
              Metrics marked &ldquo;Editable&rdquo; await verified academy records and can be
              updated anytime from the protected Admin Dashboard.
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-px border border-slateLine bg-slateLine sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <div key={stat.key} className="flex flex-col justify-between bg-obsidian p-7 sm:p-9">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-mutedDark">
                <span>0{idx + 1}</span>
                {stat.is_placeholder ? (
                  <span className="border border-vermilion/40 px-2 py-0.5 text-[9px] text-vermilion">
                    Editable
                  </span>
                ) : (
                  <span className="border border-cobalt/40 px-2 py-0.5 text-[9px] text-cobalt">
                    Verified
                  </span>
                )}
              </div>

              <div className="my-8 font-display text-5xl font-bold tracking-[-0.04em] text-ivory tabular-nums sm:text-6xl">
                {stat.is_placeholder && stat.value === 0 ? (
                  <span className="text-ivory/35">—</span>
                ) : (
                  <>
                    <span className="js-stat-counter" data-target={stat.value}>
                      {stat.value.toLocaleString()}
                    </span>
                    <span className="text-cobalt">{stat.suffix}</span>
                  </>
                )}
              </div>

              <div>
                <div className="font-display text-base font-medium text-ivory">{stat.label}</div>
                <p className="mt-1 font-mono text-[11px] text-mutedDark">{stat.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

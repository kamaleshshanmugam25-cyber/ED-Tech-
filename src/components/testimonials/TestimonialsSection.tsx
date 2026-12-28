import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageSquareQuote, Star } from 'lucide-react';
import type { PublicTestimonial } from '../../types';
import { SplitWords } from '../common/SplitWords';
import { MagneticButton } from '../common/MagneticButton';

interface TestimonialsSectionProps {
  testimonials: PublicTestimonial[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  return (
    <section className="relative overflow-hidden bg-obsidian py-24 text-ivory sm:py-28 lg:py-32">
      <div className="editorial-container">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-slateLine pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow text-mutedDark">
              <span className="eyebrow-dot" />
              08 / Student Success &amp; Testimonials
            </span>
            <SplitWords
              text="Real Learning. Real Experiences."
              highlightWords={['Real']}
              highlightClassName="text-cobalt"
              className="mt-5 font-display text-[clamp(2.2rem,5vw,4.2rem)] font-bold leading-[0.98] tracking-[-0.035em]"
            />
          </div>
          <MagneticButton
            to="/feedback"
            className="border border-white/25 px-6 py-3 text-sm font-medium text-ivory hover:border-cobalt hover:bg-cobalt"
          >
            Share Your Feedback
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        </div>

        {testimonials.length === 0 ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="border border-slateLine bg-charcoal p-8 sm:p-10 lg:col-span-7">
              <MessageSquareQuote className="h-8 w-8 text-vermilion" />
              <h3 className="mt-5 font-display text-2xl font-bold text-ivory sm:text-3xl">
                Verified student stories appear here after review.
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-mutedDark sm:text-base">
                VDRAT Academy never publishes fabricated names, stock reviews, or invented ratings.
                Completed learners can submit honest feedback directly; approved entries from the
                Admin Dashboard are automatically featured in this showcase with private details
                kept strictly confidential.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/feedback"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-cobalt px-5 text-sm font-medium text-white hover:bg-cobaltHover"
                >
                  Submit Student Feedback
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/admin"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-slateLine px-5 font-mono text-xs uppercase tracking-[0.14em] text-ivory/80 hover:border-ivory"
                >
                  Admin Review Queue
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-px border border-slateLine bg-slateLine sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {[
                { label: 'Submission Channel', value: 'Dedicated Feedback Form' },
                { label: 'Privacy Guard', value: 'Emails Never Exposed Publicly' },
                { label: 'Verification Flow', value: 'Admin Approval Before Publishing' },
              ].map((row) => (
                <div key={row.label} className="flex flex-col justify-center bg-obsidian p-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mutedDark">
                    {row.label}
                  </span>
                  <span className="mt-1.5 font-display text-lg font-semibold text-ivory">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 no-scrollbar lg:grid lg:grid-cols-3 lg:overflow-visible">
            {testimonials.map((item) => (
              <article
                key={item.id}
                className="flex w-[86vw] max-w-[380px] shrink-0 snap-start flex-col justify-between border border-slateLine bg-charcoal p-7 lg:w-auto lg:max-w-none"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1" aria-label={`Rated ${item.overall_rating} out of 5`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < item.overall_rating ? 'fill-vermilion text-vermilion' : 'text-slateLine'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-cobalt">
                      Verified
                    </span>
                  </div>
                  <p className="mt-5 text-[15px] leading-relaxed text-ivory/90">
                    &ldquo;{item.learning_experience}&rdquo;
                  </p>
                  {item.project_experience && (
                    <p className="mt-3 text-xs leading-relaxed text-mutedDark">
                      Project build: {item.project_experience}
                    </p>
                  )}
                </div>
                <div className="mt-7 border-t border-slateLine pt-4">
                  <div className="font-display text-base font-semibold text-ivory">
                    {item.student_name}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-mutedDark">
                    {item.internship_domain}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageSquareQuote, Star } from 'lucide-react';
import type { PublicTestimonial } from '../../types';
import { SplitWords } from '../common/SplitWords';
import { MagneticButton } from '../common/MagneticButton';
import { SpotlightCard } from '../common/SpotlightCard';

interface TestimonialsSectionProps {
  testimonials: PublicTestimonial[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  return (
    <section className="relative bg-surface py-24 text-ink sm:py-28 lg:py-32">
      <div className="editorial-container">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-line pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              08 / Student Testimonials
            </span>
            <SplitWords
              text="Real Learning. Real Experiences."
              highlightWords={['Real']}
              highlightClassName="text-accent"
              className="mt-5 font-display text-[clamp(2.2rem,5vw,4.2rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ink"
            />
          </div>
          <MagneticButton
            to="/feedback"
            className="rounded-lg border border-line bg-white px-6 py-3 text-sm font-semibold text-ink hover:border-accent hover:text-accent"
          >
            Share Your Feedback
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        </div>

        {testimonials.length === 0 ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-line bg-surfaceAlt p-8 sm:p-10 lg:col-span-7">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accentSoft text-accent">
                <MessageSquareQuote className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-ink sm:text-3xl">
                Verified student stories appear here after review.
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-body sm:text-base">
                Ed-Tech Academy never publishes fabricated names, stock reviews, or invented ratings.
                Graduating learners submit candid feedback directly; approved entries from the
                Admin Dashboard are automatically featured here while private emails stay protected.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/feedback"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-accent px-6 text-sm font-semibold text-white hover:bg-accentHover"
                >
                  Submit Feedback
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/admin"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-line bg-white px-5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink hover:border-ink"
                >
                  Admin Review Queue
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:col-span-5">
              {[
                { label: 'Submission Channel', value: 'Dedicated Feedback Form' },
                { label: 'Privacy Standard', value: 'Emails Never Exposed Publicly' },
                { label: 'Verification Flow', value: 'Admin Approval Before Publishing' },
              ].map((row) => (
                <div key={row.label} className="rounded-xl border border-line bg-white p-6 shadow-soft">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                    {row.label}
                  </span>
                  <div className="mt-1.5 font-display text-lg font-bold text-ink">{row.value}</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 no-scrollbar lg:grid lg:grid-cols-3 lg:overflow-visible">
            {testimonials.map((item) => (
              <SpotlightCard
                key={item.id}
                tilt
                className="w-[86vw] max-w-[380px] shrink-0 snap-start rounded-xl border border-line bg-white p-7 shadow-soft lg:w-auto lg:max-w-none"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1" aria-label={`Rated ${item.overall_rating} out of 5`}>
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < item.overall_rating ? 'fill-accent text-accent' : 'text-line'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="rounded-full bg-accentSoft px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-accent">
                        Verified
                      </span>
                    </div>
                    <p className="mt-5 text-[15px] leading-relaxed text-ink">
                      &ldquo;{item.learning_experience}&rdquo;
                    </p>
                    {item.project_experience && (
                      <p className="mt-3 text-xs leading-relaxed text-body">
                        Project: {item.project_experience}
                      </p>
                    )}
                  </div>
                  <div className="mt-7 border-t border-line pt-4">
                    <div className="font-display text-base font-bold text-ink">{item.student_name}</div>
                    <div className="mt-0.5 font-mono text-[11px] text-accent">{item.internship_domain}</div>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

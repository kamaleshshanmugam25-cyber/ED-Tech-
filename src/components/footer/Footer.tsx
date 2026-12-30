import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { COURSES_CONTENT } from '../../data/content';
import { initSectionAnimations } from '../../animations/scrollAnimations';
import { BrandLogo } from '../common/BrandLogo';
import { SplitWords } from '../common/SplitWords';
import { MagneticButton } from '../common/MagneticButton';

/* Full-width dark charcoal closing anchor section */
export function Footer() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => initSectionAnimations(ref.current), []);

  return (
    <footer ref={ref} className="relative overflow-hidden bg-charcoalBg text-white">
      <div className="hairline-grid-dark pointer-events-none absolute inset-0" />

      <div className="editorial-container relative border-b border-charcoalLine py-20 sm:py-24">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-4xl">
            <span className="eyebrow-dark">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Ed-Tech Academy
            </span>
            <SplitWords
              text="YOUR FUTURE IS BUILT BY WHAT YOU LEARN TODAY."
              highlightWords={['FUTURE', 'TODAY']}
              highlightClassName="text-blue-400"
              className="mt-5 font-display text-[clamp(2.1rem,5.2vw,4.7rem)] font-bold leading-[0.95] tracking-[-0.04em] text-white"
            />
          </div>
          <MagneticButton
            to="/courses"
            className="min-h-[54px] shrink-0 rounded-lg bg-accent px-8 text-sm font-semibold text-white shadow-sm hover:bg-accentHover"
          >
            Start Learning
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </div>

      <div className="editorial-container relative grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <BrandLogo tone="light" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-charcoalMuted">
            An entity of Ed-Tech Inc. — corporate-style learning &amp; innovation hub in Trichy
            offering practical courses, internships, industry immersion, and hackathons.
          </p>
          <p className="mt-3 text-xs leading-relaxed text-zinc-400">
            No. 30, Chennai - Theni Highway, Mannarpuram,<br />
            Tiruchirappalli, Tamil Nadu – 620020
          </p>
          <div className="mt-5 flex flex-wrap gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
            <a href="#contact" className="link-underline hover:text-white">Contact</a>
            <a href="mailto:info@edtechacademy.edu" className="link-underline hover:text-white">Email</a>
            <a href="tel:+919944548333" className="link-underline hover:text-white">+91 99445 48333</a>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
            Navigation
          </div>
          <ul className="space-y-2.5 text-sm text-zinc-300">
            <li><Link to="/" className="link-underline hover:text-white">Home</Link></li>
            <li><Link to="/courses" className="link-underline hover:text-white">All Programs</Link></li>
            <li><Link to="/feedback" className="link-underline hover:text-white">Feedback</Link></li>
            <li><Link to="/admin" className="link-underline hover:text-white">Admin Portal</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
            Programs
          </div>
          <ul className="space-y-2.5 text-sm text-zinc-300">
            {COURSES_CONTENT.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link to={`/courses/${c.slug}`} className="link-underline hover:text-white">
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
            Admissions
          </div>
          <p className="text-sm text-charcoalMuted">
            Ready to choose a track or apply for our upcoming internship cohort?
          </p>
          <a
            href="#contact"
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-charcoalLine px-5 text-sm font-semibold text-white transition-colors hover:border-accent hover:bg-accent"
          >
            Enquire Now
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="editorial-container relative overflow-hidden pt-2">
        <div
          aria-hidden="true"
          className="footer-wordmark-outline select-none text-center font-syne text-[clamp(3.2rem,14vw,11rem)] font-extrabold leading-[0.82] tracking-[-0.04em]"
        >
          Ed-Tech
        </div>
      </div>

      <div className="editorial-container relative flex flex-col items-start justify-between gap-3 border-t border-charcoalLine py-6 font-mono text-[11px] text-charcoalMuted sm:flex-row sm:items-center">
        <span>© {new Date().getFullYear()} Ed-Tech Academy. All rights reserved.</span>
        <span>White Editorial System · Accessible &amp; responsive</span>
      </div>
    </footer>
  );
}

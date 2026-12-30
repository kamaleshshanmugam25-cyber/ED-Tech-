import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { COURSES_CONTENT } from '../../data/content';
import { initSectionAnimations } from '../../animations/scrollAnimations';
import { BrandLogo } from '../common/BrandLogo';
import { SplitWords } from '../common/SplitWords';
<<<<<<< HEAD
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
=======

export function Footer() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => initSectionAnimations(ref.current), []);

  return (
    <footer ref={ref} className="relative overflow-hidden bg-obsidian text-ivory">
      {/* Cinematic closing statement */}
      <div className="editorial-container border-b border-slateLine py-20 sm:py-28">
        <span className="eyebrow text-mutedDark">
          <span className="eyebrow-dot" />
          VDRAT Academy
        </span>
        <SplitWords
          text="YOUR FUTURE IS BUILT BY WHAT YOU LEARN TODAY."
          highlightWords={['FUTURE', 'TODAY']}
          highlightClassName="text-cobalt"
          className="mt-6 max-w-5xl font-display text-[clamp(2.2rem,6vw,5.4rem)] font-bold leading-[0.95] tracking-[-0.04em]"
        />
      </div>

      {/* Links & details */}
      <div className="editorial-container grid grid-cols-1 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <BrandLogo tone="light" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-mutedDark">
            Learn Technology. Build Real Projects. Become Industry Ready. Practical courses and
            mentored internships across AI, ML, Data Science, and Engineering.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/75">
            <a href="#contact" className="link-underline hover:text-ivory">
              LinkedIn
            </a>
            <a href="#contact" className="link-underline hover:text-ivory">
              GitHub
            </a>
            <a href="#contact" className="link-underline hover:text-ivory">
              YouTube
            </a>
            <a href="#contact" className="link-underline hover:text-ivory">
              Instagram
            </a>
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
          </div>
        </div>

        <div className="lg:col-span-2">
<<<<<<< HEAD
          <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
            Navigation
          </div>
          <ul className="space-y-2.5 text-sm text-zinc-300">
            <li><Link to="/" className="link-underline hover:text-white">Home</Link></li>
            <li><Link to="/courses" className="link-underline hover:text-white">All Programs</Link></li>
            <li><Link to="/feedback" className="link-underline hover:text-white">Feedback</Link></li>
            <li><Link to="/admin" className="link-underline hover:text-white">Admin Portal</Link></li>
=======
          <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-mutedDark">
            Navigation
          </div>
          <ul className="space-y-2.5 text-sm text-ivory/80">
            <li><Link to="/" className="link-underline hover:text-ivory">Home</Link></li>
            <li><Link to="/courses" className="link-underline hover:text-ivory">All Courses</Link></li>
            <li><Link to="/feedback" className="link-underline hover:text-ivory">Student Feedback</Link></li>
            <li><Link to="/admin" className="link-underline hover:text-ivory">Admin Portal</Link></li>
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
          </ul>
        </div>

        <div className="lg:col-span-3">
<<<<<<< HEAD
          <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
            Programs
          </div>
          <ul className="space-y-2.5 text-sm text-zinc-300">
            {COURSES_CONTENT.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link to={`/courses/${c.slug}`} className="link-underline hover:text-white">
=======
          <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-mutedDark">
            Programs
          </div>
          <ul className="space-y-2.5 text-sm text-ivory/80">
            {COURSES_CONTENT.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link to={`/courses/${c.slug}`} className="link-underline hover:text-ivory">
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
<<<<<<< HEAD
          <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
            Admissions
          </div>
          <p className="text-sm text-charcoalMuted">
            Ready to choose a track or apply for our upcoming internship cohort?
          </p>
          <a
            href="#contact"
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-charcoalLine px-5 text-sm font-semibold text-white transition-colors hover:border-accent hover:bg-accent"
=======
          <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-mutedDark">
            Get Started
          </div>
          <p className="text-sm text-mutedDark">
            Ready to choose your track or apply for the next internship cohort?
          </p>
          <a
            href="#contact"
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 bg-cobalt px-5 text-sm font-medium text-white transition-colors hover:bg-cobaltHover"
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
          >
            Enquire Now
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

<<<<<<< HEAD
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
=======
      {/* Bottom copyright bar */}
      <div className="editorial-container flex flex-col items-start justify-between gap-3 border-t border-slateLine py-6 font-mono text-[11px] text-mutedDark sm:flex-row sm:items-center">
        <span>© {new Date().getFullYear()} VDRAT Academy. All rights reserved.</span>
        <span>Built with discipline · Accessible &amp; responsive</span>
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
      </div>
    </footer>
  );
}

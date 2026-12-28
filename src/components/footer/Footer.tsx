import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { COURSES_CONTENT } from '../../data/content';
import { initSectionAnimations } from '../../animations/scrollAnimations';
import { BrandLogo } from '../common/BrandLogo';
import { SplitWords } from '../common/SplitWords';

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
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-mutedDark">
            Navigation
          </div>
          <ul className="space-y-2.5 text-sm text-ivory/80">
            <li><Link to="/" className="link-underline hover:text-ivory">Home</Link></li>
            <li><Link to="/courses" className="link-underline hover:text-ivory">All Courses</Link></li>
            <li><Link to="/feedback" className="link-underline hover:text-ivory">Student Feedback</Link></li>
            <li><Link to="/admin" className="link-underline hover:text-ivory">Admin Portal</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-mutedDark">
            Programs
          </div>
          <ul className="space-y-2.5 text-sm text-ivory/80">
            {COURSES_CONTENT.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link to={`/courses/${c.slug}`} className="link-underline hover:text-ivory">
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-mutedDark">
            Get Started
          </div>
          <p className="text-sm text-mutedDark">
            Ready to choose your track or apply for the next internship cohort?
          </p>
          <a
            href="#contact"
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 bg-cobalt px-5 text-sm font-medium text-white transition-colors hover:bg-cobaltHover"
          >
            Enquire Now
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Bottom copyright bar */}
      <div className="editorial-container flex flex-col items-start justify-between gap-3 border-t border-slateLine py-6 font-mono text-[11px] text-mutedDark sm:flex-row sm:items-center">
        <span>© {new Date().getFullYear()} VDRAT Academy. All rights reserved.</span>
        <span>Built with discipline · Accessible &amp; responsive</span>
      </div>
    </footer>
  );
}

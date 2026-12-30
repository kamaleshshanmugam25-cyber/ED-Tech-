import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { EASE_EDITORIAL, gsap, prefersReducedMotion } from '../../animations/gsapConfig';
import { BrandLogo } from '../common/BrandLogo';
import { COURSES_CONTENT } from '../../data/content';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#courses', hasDropdown: true },
  { label: 'Internships', href: '#internships' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const capsuleRef = useRef<HTMLDivElement>(null);

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeId, setActiveId] = useState('#home');

  const isHome = location.pathname === '/';

  // GSAP subtle floating capsule entrance
  useEffect(() => {
    if (!capsuleRef.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        capsuleRef.current,
        { y: -14, opacity: 0, scale: 0.97 },
        { y: 0, opacity: 1, scale: 1, duration: 0.72, delay: 0.08, ease: EASE_EDITORIAL }
      );
    });
    return () => ctx.revert();
  }, []);

  // Scroll tracking: shrink capsule + hide-on-down / reveal-on-up + active section highlight
  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastY;

      setScrolled(currentY > 36);

      if (currentY < 100) {
        setHidden(false);
      } else if (delta > 8 && !mobileOpen && !dropdownOpen) {
        setHidden(true);
      } else if (delta < -6) {
        setHidden(false);
      }

      lastY = currentY;

      if (!isHome) return;
      const sections = ['home', 'about', 'courses', 'internships', 'faq', 'contact'];
      let current = '#home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 180) {
          current = `#${id}`;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome, mobileOpen, dropdownOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    setDropdownOpen(false);
    if (href === '#home' && location.pathname !== '/') {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }, 160);
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-transform duration-300 ease-editorial will-change-transform sm:px-6 sm:pt-4 ${
          hidden && !mobileOpen && !dropdownOpen ? '-translate-y-[140%]' : 'translate-y-0'
        }`}
      >
        {/* Outer floating translucent silver-white capsule */}
        <div
          ref={capsuleRef}
          className={`Ed-Tech-capsule pointer-events-auto relative mx-auto flex items-center justify-between rounded-full transition-[height,max-width,padding,box-shadow,border-color,background] duration-300 ease-editorial ${
            scrolled
              ? 'Ed-Tech-capsule-scrolled h-[52px] max-w-[1040px] pl-2.5 pr-1.5 sm:pl-3 sm:pr-2'
              : 'h-[58px] max-w-[1140px] pl-3 pr-2 sm:pl-3.5 sm:pr-2'
          }`}
        >
          {/* Left: Ed-Tech Academy Logo inside soft circular rim */}
          <Link
            to="/"
            className="touch-target inline-flex shrink-0 items-center rounded-full pl-1 pr-2 transition-opacity hover:opacity-85"
            aria-label="Ed-Tech Academy Home"
          >
            <BrandLogo tone="dark" />
          </Link>

          {/* Centre: Clean minimal links floating directly on capsule */}
          <nav
            className="hidden items-center gap-0.5 lg:flex xl:gap-1"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = isHome
                ? activeId === item.href
                : Boolean(item.hasDropdown && location.pathname.startsWith('/courses'));

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => handleNavClick(item.href)}
                      aria-expanded={dropdownOpen}
                      className={`relative inline-flex h-9 items-center gap-1 rounded-full px-3 text-[13px] font-medium transition-colors duration-200 ${
                        isActive ? 'text-[#2563EB]' : 'text-[#646464] hover:text-[#171717]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="capsule-active-pill"
                          transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                          className="absolute inset-0 rounded-full bg-[#EFF6FF]"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                      <ChevronDown
                        className={`relative z-10 h-3 w-3 transition-transform duration-200 ${
                          dropdownOpen ? 'rotate-180 text-[#2563EB]' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-1/2 top-full w-[520px] -translate-x-1/2 pt-4"
                        >
                          <div
                            className="rounded-2xl border border-[#B4B4B4]/40 bg-white/95 p-5 shadow-[0_20px_50px_-16px_rgba(15,23,42,0.18)] backdrop-blur-xl"
                          >
                            <div className="mb-3 flex items-center justify-between border-b border-line pb-3">
                              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#646464]">
                                Programs · 8 Tracks
                              </span>
                              <Link
                                to="/courses"
                                className="link-underline inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#2563EB]"
                              >
                                View all <ArrowUpRight className="h-3 w-3" />
                              </Link>
                            </div>
                            <div className="grid grid-cols-2 gap-1">
                              {COURSES_CONTENT.map((course) => (
                                <Link
                                  key={course.slug}
                                  to={`/courses/${course.slug}`}
                                  className="group flex items-start justify-between rounded-xl px-3 py-2.5 transition-colors hover:bg-[#EFF6FF]/65"
                                >
                                  <div>
                                    <div className="font-display text-[13px] font-semibold text-[#171717] group-hover:text-[#2563EB]">
                                      {course.title}
                                    </div>
                                    <div className="mt-0.5 font-mono text-[10px] text-[#646464]">
                                      {course.category} · {course.duration}
                                    </div>
                                  </div>
                                  <span className="font-mono text-[10px] text-zinc-400 group-hover:text-[#2563EB]">
                                    {course.index}
                                  </span>
                                </Link>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  className={`relative inline-flex h-9 items-center rounded-full px-3 text-[13px] font-medium transition-colors duration-200 ${
                    isActive ? 'text-[#2563EB]' : 'text-[#646464] hover:text-[#171717]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="capsule-active-pill"
                      transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[#EFF6FF]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Feedback link + Signature Black Capsule Enrol Now button */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              to="/feedback"
              className="px-2 text-[13px] font-medium text-[#646464] transition-colors duration-200 hover:text-[#171717]"
            >
              Feedback
            </Link>
            <button
              type="button"
              onClick={() => handleNavClick('#contact')}
              className={`Ed-Tech-capsule-cta group inline-flex items-center gap-1.5 rounded-full font-sans text-[13px] font-medium transition-all duration-300 ease-editorial active:scale-[0.97] ${
                scrolled ? 'h-[38px] px-5' : 'h-[42px] px-6'
              }`}
            >
              <span>Enrol Now</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Mobile compact animated hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="touch-target relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#B4B4B4]/40 bg-white/80 text-[#171717] shadow-sm lg:hidden"
          >
            <span className="sr-only">Menu</span>
            <span className="relative flex h-4 w-4 flex-col items-center justify-center">
              <span
                className={`absolute h-[1.5px] w-4 rounded-full bg-[#171717] transition-all duration-300 ease-editorial ${
                  mobileOpen ? 'rotate-45' : '-translate-y-1.5'
                }`}
              />
              <span
                className={`absolute h-[1.5px] w-4 rounded-full bg-[#171717] transition-all duration-200 ${
                  mobileOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute h-[1.5px] w-4 rounded-full bg-[#171717] transition-all duration-300 ease-editorial ${
                  mobileOpen ? '-rotate-45' : 'translate-y-1.5'
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Mobile Floating Overlay Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-white/95 px-5 pb-10 pt-24 backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col border-t border-line" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.label}
                  type="button"
                  initial={{ y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.04 + idx * 0.04, duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => handleNavClick(item.href)}
                  className="flex min-h-[58px] items-center justify-between border-b border-line text-left"
                >
                  <span className="font-display text-2xl font-bold tracking-tight text-[#171717]">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-[#2563EB]">0{idx + 1}</span>
                </motion.button>
              ))}
            </nav>

            <motion.div
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.28, duration: 0.35 }}
              className="mt-8 space-y-3"
            >
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/courses"
                  className="flex min-h-[48px] items-center justify-center rounded-full border border-line bg-surfaceAlt px-4 text-xs font-semibold text-[#171717]"
                >
                  All Programs
                </Link>
                <Link
                  to="/feedback"
                  className="flex min-h-[48px] items-center justify-center rounded-full border border-line bg-surfaceAlt px-4 text-xs font-semibold text-[#171717]"
                >
                  Feedback
                </Link>
              </div>
              <button
                type="button"
                onClick={() => handleNavClick('#contact')}
                className="Ed-Tech-capsule-cta flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full text-sm font-semibold text-white"
              >
                <span>Enrol Now</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <div className="flex items-center justify-between pt-2 font-mono text-[11px] text-[#646464]">
                <span>Ed-Tech Academy</span>
                <Link to="/admin" className="hover:text-[#2563EB]">
                  Admin Portal
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

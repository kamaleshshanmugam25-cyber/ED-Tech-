<<<<<<< HEAD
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
=======
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { MagneticButton } from '../common/MagneticButton';
import { COURSES_CONTENT } from '../../data/content';

const NAV_ITEMS = [
  { label: 'Home', href: '#home', route: '/' },
  { label: 'About', href: '#about', route: '/' },
  { label: 'Courses', href: '#courses', route: '/courses', hasDropdown: true },
  { label: 'Internships', href: '#internships', route: '/' },
  { label: 'Projects', href: '#projects', route: '/' },
  { label: 'Placements', href: '#placements', route: '/' },
  { label: 'Contact', href: '#contact', route: '/' },
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
];

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
<<<<<<< HEAD
  const capsuleRef = useRef<HTMLDivElement>(null);

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
=======
  const [scrolled, setScrolled] = useState(false);
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeId, setActiveId] = useState('#home');

  const isHome = location.pathname === '/';

<<<<<<< HEAD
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
=======
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      if (!isHome) return;
      const sections = ['home', 'about', 'courses', 'internships', 'projects', 'placements', 'contact'];
      let current = '#home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) current = `#${id}`;
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
        }
      }
      setActiveId(current);
    };
<<<<<<< HEAD

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome, mobileOpen, dropdownOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
=======
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

<<<<<<< HEAD
  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    setDropdownOpen(false);
    if (href === '#home' && location.pathname !== '/') {
=======
  const handleNavClick = (item: (typeof NAV_ITEMS)[number]) => {
    setMobileOpen(false);
    setDropdownOpen(false);
    if (item.href === '#home' && location.pathname !== '/') {
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => {
<<<<<<< HEAD
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }, 160);
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
=======
        const el = document.querySelector(item.href);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    const el = document.querySelector(item.href);
    el?.scrollIntoView({ behavior: 'smooth' });
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
  };

  return (
    <>
      <header
<<<<<<< HEAD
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
=======
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || !isHome
            ? 'border-b border-white/10 bg-obsidian/90 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="editorial-container flex h-[76px] items-center justify-between gap-4">
          <Link to="/" className="touch-target inline-flex items-center" aria-label="VDRAT Academy Home">
            <BrandLogo tone="light" />
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = isHome
                ? activeId === item.href
                : item.hasDropdown && location.pathname.startsWith('/courses');
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69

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
<<<<<<< HEAD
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
=======
                      onClick={() => handleNavClick(item)}
                      aria-expanded={dropdownOpen}
                      className={`group relative inline-flex h-11 items-center gap-1 px-3.5 font-sans text-[13px] font-medium tracking-[0.01em] transition-colors ${
                        isActive ? 'text-ivory' : 'text-ivory/70 hover:text-ivory'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-300 ${
                          dropdownOpen ? 'rotate-180 text-vermilion' : ''
                        }`}
                      />
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-dot"
                          className="absolute bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-vermilion"
                        />
                      )}
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                    </button>

                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
<<<<<<< HEAD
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
=======
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-1/2 top-full w-[520px] -translate-x-1/2 pt-3"
                        >
                          <div className="border border-white/15 bg-charcoal p-5 shadow-2xl">
                            <div className="mb-3 flex items-center justify-between border-b border-slateLine pb-3">
                              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-mutedDark">
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                                Programs · 8 Tracks
                              </span>
                              <Link
                                to="/courses"
<<<<<<< HEAD
                                className="link-underline inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#2563EB]"
=======
                                className="link-underline inline-flex items-center gap-1 font-mono text-[11px] text-cobalt"
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                              >
                                View all <ArrowUpRight className="h-3 w-3" />
                              </Link>
                            </div>
<<<<<<< HEAD
                            <div className="grid grid-cols-2 gap-1">
=======
                            <div className="grid grid-cols-2 gap-1.5">
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                              {COURSES_CONTENT.map((course) => (
                                <Link
                                  key={course.slug}
                                  to={`/courses/${course.slug}`}
<<<<<<< HEAD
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
=======
                                  className="group flex items-start justify-between rounded-sm px-3 py-2.5 transition-colors hover:bg-white/5"
                                >
                                  <div>
                                    <div className="font-display text-[13px] font-medium text-ivory group-hover:text-cobalt">
                                      {course.title}
                                    </div>
                                    <div className="mt-0.5 font-mono text-[10px] text-mutedDark">
                                      {course.category}
                                    </div>
                                  </div>
                                  <span className="font-mono text-[10px] text-mutedDark/70">
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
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
<<<<<<< HEAD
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
=======
                  onClick={() => handleNavClick(item)}
                  className={`relative inline-flex h-11 items-center px-3.5 font-sans text-[13px] font-medium tracking-[0.01em] transition-colors ${
                    isActive ? 'text-ivory' : 'text-ivory/70 hover:text-ivory'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-vermilion"
                    />
                  )}
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                </button>
              );
            })}
          </nav>

<<<<<<< HEAD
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
=======
          {/* Right actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              to="/feedback"
              className="link-underline px-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/70 hover:text-ivory"
            >
              Feedback
            </Link>
            <MagneticButton
              onClick={() => handleNavClick(NAV_ITEMS[NAV_ITEMS.length - 1])}
              className="rounded-none bg-cobalt px-5 py-2.5 font-sans text-[13px] font-medium text-white hover:bg-cobaltHover"
            >
              Enrol Now
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>

          {/* Mobile menu toggle */}
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
<<<<<<< HEAD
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
=======
            className="touch-target inline-flex items-center justify-center border border-white/15 bg-obsidian/70 text-ivory lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
          </button>
        </div>
      </header>

<<<<<<< HEAD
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
=======
      {/* Mobile full-screen overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-obsidian px-6 pb-10 pt-28 text-ivory lg:hidden"
          >
            <nav className="flex flex-col border-t border-slateLine" aria-label="Mobile navigation">
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
              {NAV_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.label}
                  type="button"
<<<<<<< HEAD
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
=======
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.08 + idx * 0.04, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => handleNavClick(item)}
                  className="flex min-h-[60px] items-center justify-between border-b border-slateLine text-left"
                >
                  <span className="font-display text-2xl font-semibold tracking-tight text-ivory">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-mutedDark">0{idx + 1}</span>
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                </motion.button>
              ))}
            </nav>

<<<<<<< HEAD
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
=======
            <div className="mt-8 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/courses"
                  className="flex min-h-[48px] items-center justify-center border border-slateLine px-4 font-mono text-xs uppercase tracking-[0.14em] text-ivory active:bg-white/10"
                >
                  All Courses
                </Link>
                <Link
                  to="/feedback"
                  className="flex min-h-[48px] items-center justify-center border border-slateLine px-4 font-mono text-xs uppercase tracking-[0.14em] text-ivory active:bg-white/10"
                >
                  Student Feedback
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                </Link>
              </div>
              <button
                type="button"
<<<<<<< HEAD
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
=======
                onClick={() => handleNavClick(NAV_ITEMS[NAV_ITEMS.length - 1])}
                className="flex min-h-[52px] w-full items-center justify-center gap-2 bg-cobalt font-sans text-sm font-semibold text-white active:bg-cobaltHover"
              >
                Start Your Journey
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <div className="flex items-center justify-between pt-2 font-mono text-[11px] text-mutedDark">
                <span>VDRAT Academy</span>
                <Link to="/admin" className="hover:text-ivory">
                  Admin Portal
                </Link>
              </div>
            </div>
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

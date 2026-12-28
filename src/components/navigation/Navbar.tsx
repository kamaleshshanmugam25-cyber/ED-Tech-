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
];

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeId, setActiveId] = useState('#home');

  const isHome = location.pathname === '/';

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
        }
      }
      setActiveId(current);
    };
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
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  const handleNavClick = (item: (typeof NAV_ITEMS)[number]) => {
    setMobileOpen(false);
    setDropdownOpen(false);
    if (item.href === '#home' && location.pathname !== '/') {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => {
        const el = document.querySelector(item.href);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    const el = document.querySelector(item.href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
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
                    </button>

                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-1/2 top-full w-[520px] -translate-x-1/2 pt-3"
                        >
                          <div className="border border-white/15 bg-charcoal p-5 shadow-2xl">
                            <div className="mb-3 flex items-center justify-between border-b border-slateLine pb-3">
                              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-mutedDark">
                                Programs · 8 Tracks
                              </span>
                              <Link
                                to="/courses"
                                className="link-underline inline-flex items-center gap-1 font-mono text-[11px] text-cobalt"
                              >
                                View all <ArrowUpRight className="h-3 w-3" />
                              </Link>
                            </div>
                            <div className="grid grid-cols-2 gap-1.5">
                              {COURSES_CONTENT.map((course) => (
                                <Link
                                  key={course.slug}
                                  to={`/courses/${course.slug}`}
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
                </button>
              );
            })}
          </nav>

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
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="touch-target inline-flex items-center justify-center border border-white/15 bg-obsidian/70 text-ivory lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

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
              {NAV_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.label}
                  type="button"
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
                </motion.button>
              ))}
            </nav>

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
                </Link>
              </div>
              <button
                type="button"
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
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

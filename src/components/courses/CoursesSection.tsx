<<<<<<< HEAD
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Clock, Layers } from 'lucide-react';
=======
import { useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Layers } from 'lucide-react';
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
import type { ApiCourse } from '../../types';
import { COURSES_CONTENT } from '../../data/content';
import { initSectionAnimations } from '../../animations/scrollAnimations';
import { SplitWords } from '../common/SplitWords';
import { VisualPlate } from '../common/VisualPlate';
<<<<<<< HEAD
import { SpotlightCard } from '../common/SpotlightCard';
=======
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69

interface CoursesSectionProps {
  apiCourses: ApiCourse[];
}

<<<<<<< HEAD
const FILTER_TABS = ['All', 'Core AI', 'Engineering', 'Analytics', 'Foundation'];

export function CoursesSection({ apiCourses }: CoursesSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
=======
export function CoursesSection({ apiCourses }: CoursesSectionProps) {
  const ref = useRef<HTMLElement>(null);
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69

  useEffect(() => initSectionAnimations(ref.current), []);

  const courses = useMemo(() => {
    const map = new Map(apiCourses.map((c) => [c.slug, c]));
    return COURSES_CONTENT.map((c) => {
      const live = map.get(c.slug);
      return live
        ? { ...c, duration: live.duration, level: live.level, is_featured: live.is_featured }
        : c;
<<<<<<< HEAD
    }).filter((c) => activeFilter === 'All' || c.category === activeFilter || (activeFilter === 'Core AI' && c.category === 'Advanced AI'));
  }, [apiCourses, activeFilter]);
=======
    });
  }, [apiCourses]);
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69

  return (
    <section
      id="courses"
      ref={ref}
<<<<<<< HEAD
      className="relative overflow-hidden border-t border-line bg-surfaceAlt py-24 text-ink sm:py-28 lg:py-36"
    >
      <div className="editorial-container">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-line pb-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="eyebrow">
=======
      className="relative overflow-hidden bg-charcoal py-24 text-ivory sm:py-28 lg:py-36"
    >
      <div className="editorial-container">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-slateLine pb-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="eyebrow text-mutedDark">
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
              <span className="eyebrow-dot" />
              04 / Programs &amp; Courses
            </span>
            <SplitWords
              text="Find Your Path in Technology."
              highlightWords={['Path', 'Technology']}
<<<<<<< HEAD
              highlightClassName="text-accent"
              className="mt-5 font-display text-[clamp(2.3rem,5.2vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ink"
            />
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <p className="max-w-sm text-sm leading-relaxed text-body lg:text-right">
              Eight structured engineering and AI programs built around hands-on labs, mentor code
              reviews, and deployable projects.
            </p>
            <Link
              to="/courses"
              className="link-underline inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent"
            >
              Browse full catalog <ArrowUpRight className="h-3.5 w-3.5" />
=======
              highlightClassName="text-cobalt"
              className="mt-5 font-display text-[clamp(2.3rem,5.2vw,4.6rem)] font-bold leading-[0.98] tracking-[-0.035em]"
            />
          </div>
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <p className="max-w-sm text-sm leading-relaxed text-mutedDark lg:text-right">
              Eight structured engineering and AI tracks designed around practical assignments,
              modern tools, and working capstone projects.
            </p>
            <Link
              to="/courses"
              className="link-underline inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-ivory"
            >
              Browse full catalog <ArrowUpRight className="h-3.5 w-3.5 text-vermilion" />
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
            </Link>
          </div>
        </div>

<<<<<<< HEAD
        <div className="mb-10 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {FILTER_TABS.map((tab) => {
            const active = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveFilter(tab)}
                className={`relative touch-target shrink-0 rounded-full px-5 py-2 text-xs font-medium tracking-[0.04em] transition-colors ${
                  active
                    ? 'text-white'
                    : 'border border-line bg-white text-body hover:border-ink/40 hover:text-ink'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="home-course-filter"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-accent"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {courses.map((course, idx) => {
            const isHeroPair = activeFilter === 'All' && idx < 2;
            const isExpanded = expandedSlug === course.slug;

            return (
              <motion.div
                layout
                key={course.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.24), ease: [0.22, 1, 0.36, 1] }}
                className={activeFilter === 'All' ? course.spanClass : 'lg:col-span-4'}
              >
                <SpotlightCard
                  tilt
                  className="group h-full rounded-xl border border-line bg-white shadow-soft transition-colors duration-300 hover:border-blue-300"
                >
                  <div className="flex h-full flex-col">
                    <Link
                      to={`/courses/${course.slug}`}
                      data-cursor-label="Explore"
                      className={`relative block overflow-hidden border-b border-line bg-charcoalBg ${
                        isHeroPair ? 'aspect-[16/10]' : 'aspect-[16/11]'
                      }`}
                    >
                      <div data-reveal="clip" className="h-full w-full transition-transform duration-700 ease-editorial group-hover:scale-[1.05]">
                        <VisualPlate
                          variant={course.visualType}
                          alt={`${course.title} program showcase at Ed-Tech Academy`}
                          snippet={course.codeSnippet}
                        />
                      </div>
                      <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="rounded-md bg-white/95 px-2.5 py-1 font-mono text-[10px] font-semibold text-ink shadow-sm">
                            {course.index}
                          </span>
                          <span className="rounded-md bg-white/90 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink backdrop-blur-sm">
                            {course.category}
                          </span>
                        </div>
                        {idx === 0 && activeFilter === 'All' && (
                          <span className="rounded-md bg-accent px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-white shadow-sm">
                            Featured
                          </span>
                        )}
                      </div>
                    </Link>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <Link to={`/courses/${course.slug}`}>
                            <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink transition-colors group-hover:text-accent">
                              {course.title}
                            </h3>
                          </Link>
                          <Link
                            to={`/courses/${course.slug}`}
                            aria-label={`View ${course.title} syllabus`}
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line text-ink transition-all duration-300 hover:border-accent hover:bg-accent hover:text-white"
                          >
                            <ArrowUpRight className="h-4 w-4" />
                          </Link>
                        </div>

                        <p className="mt-2.5 text-sm leading-relaxed text-body">{course.tagline}</p>

                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {course.skills.slice(0, 4).map((skill) => (
                            <span
                              key={skill}
                              className="rounded-md border border-line bg-surfaceAlt px-2.5 py-1 font-mono text-[10px] text-ink"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>

                        {/* Mobile tap-to-expand preview */}
                        <div className="mt-4 lg:hidden">
                          <button
                            type="button"
                            onClick={() => setExpandedSlug(isExpanded ? null : course.slug)}
                            aria-expanded={isExpanded}
                            className="inline-flex min-h-[40px] items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-accent"
                          >
                            <span>{isExpanded ? 'Hide Details' : 'Quick Preview'}</span>
                            <ChevronDown
                              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.25 }}
                                className="overflow-hidden"
                              >
                                <div className="mt-3 space-y-3 rounded-xl border border-blue-100 bg-accentSoft p-4">
                                  <p className="text-xs leading-relaxed text-ink">
                                    {course.description}
                                  </p>
                                  <Link
                                    to={`/courses/${course.slug}`}
                                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-lg bg-accent px-4 text-xs font-semibold text-white"
                                  >
                                    Open Full Syllabus
                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                  </Link>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 font-mono text-[11px] text-body">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-accent" />
                          {course.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Layers className="h-3.5 w-3.5 text-ink/60" />
                          {course.level}
                        </span>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </motion.div>
=======
        {/* Asymmetrical editorial grid */}
        <div data-stagger-group className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {courses.map((course, idx) => {
            const isHeroPair = idx < 2;
            return (
              <Link
                key={course.slug}
                to={`/courses/${course.slug}`}
                data-stagger-item
                data-cursor-label="Explore"
                className={`group relative flex flex-col overflow-hidden border border-slateLine bg-obsidian transition-colors duration-500 hover:border-cobalt/70 focus-visible:border-cobalt active:scale-[0.99] ${course.spanClass}`}
              >
                {/* Media / Editorial Plate */}
                <div
                  className={`relative overflow-hidden border-b border-slateLine ${
                    isHeroPair ? 'aspect-[16/10]' : 'aspect-[16/11]'
                  }`}
                >
                  <div className="h-full w-full transition-transform duration-700 ease-editorial group-hover:scale-[1.05]">
                    <VisualPlate
                      variant={course.visualType}
                      alt={`${course.title} curriculum showcase at VDRAT Academy`}
                      snippet={course.codeSnippet}
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent opacity-70" />
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="bg-obsidian/85 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-ivory backdrop-blur-sm">
                      {course.index}
                    </span>
                    <span className="border border-white/15 bg-obsidian/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory/80 backdrop-blur-sm">
                      {course.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-ivory transition-colors group-hover:text-cobalt sm:text-[1.65rem]">
                        {course.title}
                      </h3>
                      <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-slateLine text-ivory/75 transition-all duration-300 group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-mutedDark">
                      {course.tagline}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {course.skills.slice(0, 4).map((skill) => (
                        <span
                          key={skill}
                          className="border border-slateLine bg-graphite/50 px-2.5 py-1 font-mono text-[10px] text-ivory/80"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slateLine pt-4 font-mono text-[11px] text-mutedDark">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-vermilion" />
                      {course.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Layers className="h-3.5 w-3.5 text-cobalt" />
                      {course.level}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
      </div>
    </section>
  );
}

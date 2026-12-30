import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
<<<<<<< HEAD
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers, X } from 'lucide-react';
=======
import { ArrowUpRight, Layers, X } from 'lucide-react';
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';
import { PROJECTS_DATA, type ProjectCategory, type ProjectItem } from '../../data/content';
import { SplitWords } from '../common/SplitWords';
import { VisualPlate } from '../common/VisualPlate';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Artificial Intelligence',
  'Machine Learning',
  'Web Applications',
  'Python Applications',
  'Data Science',
];

<<<<<<< HEAD
/* Occasional full-width dark charcoal contrast band for cinematic visual rhythm */
export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
=======
export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
  const trackWrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

<<<<<<< HEAD
  const selectedProject: ProjectItem | null =
    selectedIdx !== null && filtered[selectedIdx] ? filtered[selectedIdx] : null;

  const setSelectedProject = (proj: ProjectItem | null) => {
    if (!proj) {
      setSelectedIdx(null);
      return;
    }
    const i = filtered.findIndex((p) => p.id === proj.id);
    setSelectedIdx(i >= 0 ? i : 0);
  };

  const stepProject = (dir: -1 | 1) => {
    setSelectedIdx((prev) => {
      if (prev === null) return 0;
      return (prev + dir + filtered.length) % filtered.length;
    });
  };

=======
  // Desktop vertical-scroll-driven horizontal showcase (only when showing All 6 cards)
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
  useEffect(() => {
    if (
      activeCategory !== 'All' ||
      !trackWrapperRef.current ||
      !trackRef.current ||
      prefersReducedMotion()
    ) {
      return;
    }

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current!;
      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 112);

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: trackWrapperRef.current,
          start: 'top top',
          end: () => `+=${getScrollAmount()}`,
          pin: true,
<<<<<<< HEAD
          scrub: 0.85,
=======
          scrub: 0.9,
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    });

    return () => mm.revert();
  }, [activeCategory]);

  return (
<<<<<<< HEAD
    <section id="projects" className="relative overflow-hidden bg-charcoalBg text-white">
      <div className="hairline-grid-dark pointer-events-none absolute inset-0" />
      <div className="editorial-container relative pb-10 pt-24 sm:pt-28 lg:pt-36">
        <div className="flex flex-col justify-between gap-8 border-b border-charcoalLine pb-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="eyebrow-dark">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
=======
    <section id="projects" className="relative overflow-hidden bg-obsidian text-ivory">
      <div className="editorial-container pb-10 pt-24 sm:pt-28 lg:pt-36">
        <div className="flex flex-col justify-between gap-8 border-b border-slateLine pb-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="eyebrow text-mutedDark">
              <span className="eyebrow-dot" />
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
              06 / Project Showcase
            </span>
            <SplitWords
              text="Don't Just Learn Code. Create Something Real."
              highlightWords={['Create', 'Real']}
<<<<<<< HEAD
              highlightClassName="text-blue-400"
              className="mt-5 font-display text-[clamp(2.25rem,5vw,4.35rem)] font-bold leading-[0.98] tracking-[-0.035em] text-white"
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-charcoalMuted lg:text-right">
            Reference project blueprints illustrating the depth and architecture learners build across
            our AI, data, and full-stack tracks.
          </p>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setSelectedIdx(null);
                  }}
                  className={`relative touch-target shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'text-white'
                      : 'border border-charcoalLine bg-charcoalCard text-zinc-300 hover:border-zinc-500'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-accent"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => setSelectedIdx(0)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-charcoalLine bg-charcoalCard px-4 font-mono text-[11px] text-zinc-200 transition-colors hover:border-blue-400 hover:text-white"
            >
              Quick Browse ({filtered.length})
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop horizontal scroll showcase */}
      {activeCategory === 'All' && (
=======
              highlightClassName="text-vermilion"
              className="mt-5 font-display text-[clamp(2.25rem,5vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.035em]"
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-mutedDark lg:text-right">
            Reference project blueprints illustrating the depth and architecture learners build.
            Replace with verified student cohort deployments as cohorts graduate.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-7 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`touch-target shrink-0 border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                  active
                    ? 'border-cobalt bg-cobalt text-white'
                    : 'border-slateLine bg-charcoal text-ivory/75 hover:border-ivory/50 hover:text-ivory'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop horizontal scroll track when "All" is selected */}
      {activeCategory === 'All' ? (
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
        <div ref={trackWrapperRef} className="hidden min-h-[78vh] items-center lg:flex">
          <div ref={trackRef} className="flex gap-6 px-12 xl:px-16">
            {filtered.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedProject(project)}
                data-cursor-label="Inspect"
<<<<<<< HEAD
                className={`group flex shrink-0 flex-col overflow-hidden rounded-xl border border-charcoalLine bg-charcoalCard text-left transition-colors hover:border-blue-500/60 ${
                  idx === 0 ? 'w-[540px]' : 'w-[430px]'
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-charcoalLine">
=======
                className={`group flex shrink-0 flex-col overflow-hidden border border-slateLine bg-charcoal text-left transition-colors duration-300 hover:border-cobalt ${
                  idx === 0 ? 'w-[560px]' : 'w-[440px]'
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slateLine">
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                  <div className="h-full w-full transition-transform duration-700 ease-editorial group-hover:scale-105">
                    <VisualPlate variant={project.visual} alt={project.title} />
                  </div>
                  <div className="absolute left-4 top-4 flex items-center gap-2">
<<<<<<< HEAD
                    <span className="rounded-md bg-black/75 px-2.5 py-1 font-mono text-[10px] font-medium text-white backdrop-blur-sm">
                      {project.index}
                    </span>
                    <span className="rounded-md border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-200 backdrop-blur-sm">
=======
                    <span className="bg-obsidian/85 px-2.5 py-1 font-mono text-[10px] text-ivory">
                      {project.index}
                    </span>
                    <span className="border border-white/15 bg-obsidian/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory/80">
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                      Blueprint
                    </span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
<<<<<<< HEAD
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-blue-400">
                      {project.category}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold text-white group-hover:text-blue-300">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-charcoalMuted">{project.summary}</p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-charcoalLine pt-4">
                    <span className="font-mono text-[10px] text-zinc-400">
                      {project.tags.slice(0, 3).map((t) => `#${t}`).join('  ')}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-blue-400">
                      Inspect <ArrowUpRight className="h-3.5 w-3.5" />
=======
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-cobalt">
                      {project.category}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold text-ivory group-hover:text-cobalt">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-mutedDark">{project.summary}</p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-slateLine pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="font-mono text-[10px] text-ivory/75">
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory group-hover:text-vermilion">
                      View <ArrowUpRight className="h-3.5 w-3.5" />
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
<<<<<<< HEAD
      )}

      {/* Mobile swipe carousel + filtered grid */}
      <div className={`editorial-container relative pb-24 pt-4 sm:pb-28 ${activeCategory === 'All' ? 'lg:hidden' : ''}`}>
=======
      ) : null}

      {/* Mobile swipe carousel + filtered desktop grid */}
      <div
        className={`editorial-container pb-24 pt-4 sm:pb-28 ${
          activeCategory === 'All' ? 'lg:hidden' : ''
        }`}
      >
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
        <div
          className={
            activeCategory === 'All'
              ? 'flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 no-scrollbar'
              : 'grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3'
          }
        >
          {filtered.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
<<<<<<< HEAD
              className={`group flex flex-col overflow-hidden rounded-xl border border-charcoalLine bg-charcoalCard text-left transition-colors hover:border-blue-500/60 ${
                activeCategory === 'All' ? 'w-[86vw] max-w-[380px] shrink-0 snap-start' : 'w-full'
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-charcoalLine">
                <VisualPlate variant={project.visual} alt={project.title} />
                <span className="absolute left-3 top-3 rounded-md bg-black/75 px-2.5 py-1 font-mono text-[10px] text-white">
=======
              className={`group flex flex-col overflow-hidden border border-slateLine bg-charcoal text-left transition-colors hover:border-cobalt active:scale-[0.99] ${
                activeCategory === 'All' ? 'w-[86vw] max-w-[380px] shrink-0 snap-start' : 'w-full'
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slateLine">
                <VisualPlate variant={project.visual} alt={project.title} />
                <span className="absolute left-3 top-3 bg-obsidian/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory">
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                  {project.index} · Blueprint
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
<<<<<<< HEAD
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-blue-400">
                    {project.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-white">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoalMuted">{project.summary}</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-charcoalLine pt-3 font-mono text-[11px] text-zinc-300">
                  <span>{project.tags.slice(0, 3).join(' · ')}</span>
                  <ArrowUpRight className="h-4 w-4 text-blue-400" />
=======
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-cobalt">
                    {project.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-ivory">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mutedDark">{project.summary}</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slateLine pt-3 font-mono text-[11px] text-ivory/80">
                  <span>{project.tags.slice(0, 3).join(' · ')}</span>
                  <ArrowUpRight className="h-4 w-4 text-vermilion" />
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

<<<<<<< HEAD
      {/* Modal */}
=======
      {/* Project Detail Modal */}
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
<<<<<<< HEAD
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
=======
            className="fixed inset-0 z-[90] flex items-center justify-center bg-obsidian/85 p-4 backdrop-blur-sm"
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
<<<<<<< HEAD
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line bg-white text-ink shadow-2xl"
            >
              <div className="relative aspect-[16/9] w-full border-b border-line bg-charcoalBg">
=======
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-slateLine bg-charcoal text-ivory shadow-2xl"
            >
              <div className="relative aspect-[16/9] w-full border-b border-slateLine">
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                <VisualPlate variant={selectedProject.visual} alt={selectedProject.title} />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
<<<<<<< HEAD
                  className="touch-target absolute right-4 top-4 inline-flex items-center justify-center rounded-lg bg-white/95 text-ink shadow-sm hover:bg-accent hover:text-white"
=======
                  className="touch-target absolute right-4 top-4 inline-flex items-center justify-center border border-white/20 bg-obsidian/80 text-ivory hover:bg-cobalt"
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-6 sm:p-8">
<<<<<<< HEAD
                <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                  <Layers className="h-3.5 w-3.5" />
                  <span>{selectedProject.category} · Reference Blueprint</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
                  {selectedProject.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-body sm:text-base">
                  {selectedProject.summary}
                </p>
                <div className="mt-6 rounded-xl border border-blue-100 bg-accentSoft p-4">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                    Architecture Overview
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink">{selectedProject.architecture}</p>
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span key={tag} className="rounded-md border border-line bg-surfaceAlt px-3 py-1 font-mono text-[11px] text-ink">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="mr-1 font-mono text-[11px] text-body tabular-nums">
                      {String((selectedIdx ?? 0) + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      onClick={() => stepProject(-1)}
                      aria-label="Previous project"
                      className="touch-target inline-flex items-center justify-center rounded-lg border border-line bg-white text-ink hover:border-accent hover:text-accent"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepProject(1)}
                      aria-label="Next project"
                      className="touch-target inline-flex items-center justify-center rounded-lg bg-accent text-white hover:bg-accentHover"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
=======
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-cobalt">
                  <Layers className="h-3.5 w-3.5" />
                  <span>{selectedProject.category} · Reference Project Blueprint</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                  {selectedProject.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-mutedDark sm:text-base">
                  {selectedProject.summary}
                </p>
                <div className="mt-6 border border-slateLine bg-obsidian p-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-vermilion">
                    Architecture Overview
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/85">
                    {selectedProject.architecture}
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-slateLine bg-graphite px-3 py-1 font-mono text-[11px] text-ivory"
                    >
                      {tag}
                    </span>
                  ))}
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Layers, X } from 'lucide-react';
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

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const trackWrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  // Desktop vertical-scroll-driven horizontal showcase (only when showing All 6 cards)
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
          scrub: 0.9,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    });

    return () => mm.revert();
  }, [activeCategory]);

  return (
    <section id="projects" className="relative overflow-hidden bg-obsidian text-ivory">
      <div className="editorial-container pb-10 pt-24 sm:pt-28 lg:pt-36">
        <div className="flex flex-col justify-between gap-8 border-b border-slateLine pb-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="eyebrow text-mutedDark">
              <span className="eyebrow-dot" />
              06 / Project Showcase
            </span>
            <SplitWords
              text="Don't Just Learn Code. Create Something Real."
              highlightWords={['Create', 'Real']}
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
        <div ref={trackWrapperRef} className="hidden min-h-[78vh] items-center lg:flex">
          <div ref={trackRef} className="flex gap-6 px-12 xl:px-16">
            {filtered.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedProject(project)}
                data-cursor-label="Inspect"
                className={`group flex shrink-0 flex-col overflow-hidden border border-slateLine bg-charcoal text-left transition-colors duration-300 hover:border-cobalt ${
                  idx === 0 ? 'w-[560px]' : 'w-[440px]'
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slateLine">
                  <div className="h-full w-full transition-transform duration-700 ease-editorial group-hover:scale-105">
                    <VisualPlate variant={project.visual} alt={project.title} />
                  </div>
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="bg-obsidian/85 px-2.5 py-1 font-mono text-[10px] text-ivory">
                      {project.index}
                    </span>
                    <span className="border border-white/15 bg-obsidian/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory/80">
                      Blueprint
                    </span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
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
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {/* Mobile swipe carousel + filtered desktop grid */}
      <div
        className={`editorial-container pb-24 pt-4 sm:pb-28 ${
          activeCategory === 'All' ? 'lg:hidden' : ''
        }`}
      >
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
              className={`group flex flex-col overflow-hidden border border-slateLine bg-charcoal text-left transition-colors hover:border-cobalt active:scale-[0.99] ${
                activeCategory === 'All' ? 'w-[86vw] max-w-[380px] shrink-0 snap-start' : 'w-full'
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slateLine">
                <VisualPlate variant={project.visual} alt={project.title} />
                <span className="absolute left-3 top-3 bg-obsidian/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory">
                  {project.index} · Blueprint
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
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
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-obsidian/85 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-slateLine bg-charcoal text-ivory shadow-2xl"
            >
              <div className="relative aspect-[16/9] w-full border-b border-slateLine">
                <VisualPlate variant={selectedProject.visual} alt={selectedProject.title} />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="touch-target absolute right-4 top-4 inline-flex items-center justify-center border border-white/20 bg-obsidian/80 text-ivory hover:bg-cobalt"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-6 sm:p-8">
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
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

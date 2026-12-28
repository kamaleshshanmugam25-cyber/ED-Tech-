import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Layers } from 'lucide-react';
import { COURSES_CONTENT } from '../data/content';
import type { ApiCourse } from '../types';
import { api } from '../services/api';
import { VisualPlate } from '../components/common/VisualPlate';
import { Footer } from '../components/footer/Footer';

export function CoursesPage() {
  const [apiCourses, setApiCourses] = useState<ApiCourse[]>([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
    api.getCourses().then(setApiCourses).catch(() => {});
  }, []);

  const categories = ['All', 'Core AI', 'Advanced AI', 'Engineering', 'Analytics', 'Foundation'];

  const merged = useMemo(() => {
    const map = new Map(apiCourses.map((c) => [c.slug, c]));
    return COURSES_CONTENT.map((c) => {
      const live = map.get(c.slug);
      return live ? { ...c, duration: live.duration, level: live.level } : c;
    }).filter((c) => filter === 'All' || c.category === filter);
  }, [apiCourses, filter]);

  return (
    <div className="min-h-screen bg-obsidian pt-[76px] text-ivory">
      <div className="editorial-container py-16 sm:py-24">
        <span className="eyebrow text-mutedDark">
          <span className="eyebrow-dot" />
          Program Catalogue
        </span>
        <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.95] tracking-[-0.04em]">
          All Technical Programs.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-mutedDark">
          Explore structured, project-driven tracks across Python, AI, Machine Learning, Deep
          Learning, Data Science, Frontend, Backend, and Full-Stack Web Development.
        </p>

        <div className="mt-10 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`touch-target shrink-0 border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                filter === cat
                  ? 'border-cobalt bg-cobalt text-white'
                  : 'border-slateLine bg-charcoal text-ivory/80 hover:border-ivory/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {merged.map((course) => (
            <Link
              key={course.slug}
              to={`/courses/${course.slug}`}
              className="group flex flex-col overflow-hidden border border-slateLine bg-charcoal transition-colors hover:border-cobalt"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slateLine">
                <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                  <VisualPlate variant={course.visualType} alt={course.title} snippet={course.codeSnippet} />
                </div>
                <span className="absolute left-3 top-3 bg-obsidian/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory">
                  {course.index} · {course.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h2 className="font-display text-2xl font-bold text-ivory group-hover:text-cobalt">
                    {course.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-mutedDark">{course.tagline}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {course.skills.slice(0, 4).map((s) => (
                      <span key={s} className="border border-slateLine bg-obsidian px-2.5 py-1 font-mono text-[10px] text-ivory/80">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-slateLine pt-4 font-mono text-[11px] text-mutedDark">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-vermilion" /> {course.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5 text-cobalt" /> {course.level}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ivory" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}

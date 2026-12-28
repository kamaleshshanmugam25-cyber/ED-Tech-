import { useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Layers } from 'lucide-react';
import type { ApiCourse } from '../../types';
import { COURSES_CONTENT } from '../../data/content';
import { initSectionAnimations } from '../../animations/scrollAnimations';
import { SplitWords } from '../common/SplitWords';
import { VisualPlate } from '../common/VisualPlate';

interface CoursesSectionProps {
  apiCourses: ApiCourse[];
}

export function CoursesSection({ apiCourses }: CoursesSectionProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => initSectionAnimations(ref.current), []);

  const courses = useMemo(() => {
    const map = new Map(apiCourses.map((c) => [c.slug, c]));
    return COURSES_CONTENT.map((c) => {
      const live = map.get(c.slug);
      return live
        ? { ...c, duration: live.duration, level: live.level, is_featured: live.is_featured }
        : c;
    });
  }, [apiCourses]);

  return (
    <section
      id="courses"
      ref={ref}
      className="relative overflow-hidden bg-charcoal py-24 text-ivory sm:py-28 lg:py-36"
    >
      <div className="editorial-container">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-slateLine pb-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="eyebrow text-mutedDark">
              <span className="eyebrow-dot" />
              04 / Programs &amp; Courses
            </span>
            <SplitWords
              text="Find Your Path in Technology."
              highlightWords={['Path', 'Technology']}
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
            </Link>
          </div>
        </div>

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
      </div>
    </section>
  );
}

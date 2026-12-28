import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { initSectionAnimations } from '../../animations/scrollAnimations';
import { SplitWords } from '../common/SplitWords';
import { MagneticButton } from '../common/MagneticButton';
import aboutWorkshop from '../../assets/about-workshop.jpg';

const JOURNEY = [
  { step: '01', label: 'Discover', detail: 'Find the track aligned with your curiosity and strengths.' },
  { step: '02', label: 'Learn', detail: 'Master core fundamentals with live, structured breakdowns.' },
  { step: '03', label: 'Practice', detail: 'Solve practical briefs and debug real-world edge cases.' },
  { step: '04', label: 'Build', detail: 'Ship documented software, data, or AI projects end-to-end.' },
  { step: '05', label: 'Grow', detail: 'Step forward with sharper skills and a verifiable portfolio.' },
];

export function AboutSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => initSectionAnimations(ref.current), []);

  return (
    <section
      id="about"
      ref={ref}
      className="relative overflow-hidden bg-ivory py-24 text-ink sm:py-28 lg:py-36"
    >
      <div className="hairline-grid-light pointer-events-none absolute inset-0" />
      <div className="editorial-container relative">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial column */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <span className="eyebrow text-mutedLight">
                <span className="eyebrow-dot" />
                02 / About VDRAT Academy
              </span>

              <SplitWords
                text="Education Should Go Beyond Theory."
                highlightWords={['Beyond', 'Theory']}
                highlightClassName="text-cobalt"
                className="mt-6 font-display text-[clamp(2.3rem,5vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ink"
              />

              <p
                data-reveal="up"
                data-delay="0.1"
                className="mt-7 max-w-xl text-base leading-relaxed text-mutedLight sm:text-lg"
              >
                Most learners spend months memorizing definitions without ever building a working
                system. VDRAT Academy exists to close that gap—combining clear technical
                instruction with hands-on implementation, honest code reviews, and real project
                accountability.
              </p>

              <p
                data-reveal="up"
                data-delay="0.16"
                className="mt-4 max-w-xl text-[15px] leading-relaxed text-mutedLight"
              >
                Every course and internship is engineered around what modern teams actually value:
                structured thinking, clean execution, collaboration, and the confidence to explain
                every decision behind your work.
              </p>

              <div data-reveal="up" data-delay="0.22" className="mt-9">
                <MagneticButton
                  onClick={() => document.querySelector('#courses')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-obsidian px-6 py-3.5 text-sm font-medium text-ivory hover:bg-cobalt"
                >
                  Explore Curriculum
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>

            {/* Learning Journey micro-manifesto */}
            <div data-stagger-group className="mt-14 border-t border-stoneLine pt-8">
              <div className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-mutedLight">
                Learning Trajectory
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {JOURNEY.map((item) => (
                  <div
                    key={item.step}
                    data-stagger-item
                    className="group flex items-start gap-4 border-b border-stoneLine/80 pb-4 transition-colors hover:border-cobalt"
                  >
                    <span className="font-mono text-xs font-medium text-vermilion">{item.step}</span>
                    <div>
                      <div className="font-display text-base font-semibold text-ink transition-colors group-hover:text-cobalt">
                        {item.label}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-mutedLight">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right cinematic workshop photograph with parallax */}
          <div className="lg:col-span-6">
            <div
              data-reveal="clip"
              className="relative overflow-hidden border border-stoneLine bg-sand lg:sticky lg:top-28"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={aboutWorkshop}
                  alt="Students collaborating around an oak table while a mentor maps architecture on a glass board"
                  loading="lazy"
                  data-parallax="26"
                  className="h-[108%] w-full object-cover object-top"
                />
              </div>
              <div className="flex items-center justify-between border-t border-stoneLine bg-ivory px-5 py-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink">
                  Collaborative Studio Format
                </span>
                <span className="font-mono text-[11px] text-mutedLight">Mentor-led</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

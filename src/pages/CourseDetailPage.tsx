<<<<<<< HEAD
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Clock, Layers } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../animations/gsapConfig';
import { COURSES_CONTENT } from '../data/content';
import { api } from '../services/api';
import { PageTransition } from '../components/common/PageTransition';
=======
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Clock, Layers } from 'lucide-react';
import { COURSES_CONTENT } from '../data/content';
import { api } from '../services/api';
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
import { VisualPlate } from '../components/common/VisualPlate';
import { MagneticButton } from '../components/common/MagneticButton';
import { Footer } from '../components/footer/Footer';

export function CourseDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
<<<<<<< HEAD
  const syllabusRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

=======
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
  const baseCourse = COURSES_CONTENT.find((c) => c.slug === slug);
  const [liveDuration, setLiveDuration] = useState(baseCourse?.duration ?? '');
  const [liveLevel, setLiveLevel] = useState(baseCourse?.level ?? '');

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!baseCourse) return;
    setLiveDuration(baseCourse.duration);
    setLiveLevel(baseCourse.level);
    api
      .getCourses()
      .then((list) => {
        const match = list.find((c) => c.slug === baseCourse.slug);
        if (match) {
          setLiveDuration(match.duration);
          setLiveLevel(match.level);
        }
      })
      .catch(() => {});
  }, [baseCourse]);

<<<<<<< HEAD
  useEffect(() => {
    if (!syllabusRef.current || !railRef.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        railRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: syllabusRef.current,
            start: 'top 76%',
            end: 'bottom 70%',
            scrub: 0.6,
          },
        }
      );
    }, syllabusRef);
    return () => ctx.revert();
  }, [slug]);

  if (!baseCourse) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-surface px-6 text-center text-ink">
        <h1 className="font-display text-3xl font-bold">Program Not Found</h1>
        <Link to="/courses" className="mt-6 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white">
=======
  if (!baseCourse) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-obsidian px-6 text-center text-ivory">
        <h1 className="font-display text-3xl font-bold">Program Not Found</h1>
        <p className="mt-2 text-sm text-mutedDark">The requested course slug does not exist.</p>
        <Link to="/courses" className="mt-6 bg-cobalt px-6 py-3 text-sm font-medium text-white">
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
          Browse All Programs
        </Link>
      </div>
    );
  }

  const goEnquire = () => {
    navigate('/');
    window.setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
<<<<<<< HEAD
    }, 180);
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-surface pt-[72px] text-ink">
        <div className="editorial-container py-12 sm:py-16">
          <Link
            to="/courses"
            className="link-underline inline-flex min-h-[40px] items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-body hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Programs
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6"
            >
              <span className="eyebrow-pill">
                <span>{baseCourse.index}</span>
                <span>/</span>
                <span>{baseCourse.category}</span>
              </span>
              <h1 className="mt-5 font-display text-[clamp(2.4rem,5.5vw,4.5rem)] font-bold leading-[0.96] tracking-[-0.035em] text-ink">
                {baseCourse.title}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-body sm:text-lg">
                {baseCourse.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-5 border-y border-line py-5 font-mono text-xs text-ink">
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-accent" /> {liveDuration}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Layers className="h-4 w-4 text-ink/60" /> {liveLevel}
                </span>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <MagneticButton
                  onClick={goEnquire}
                  className="rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-white hover:bg-accentHover"
                >
                  Enquire About Program
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
                <Link
                  to="/feedback"
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-line bg-white px-6 text-sm font-semibold text-ink hover:border-ink"
                >
                  Student Feedback
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6"
            >
              <div className="overflow-hidden rounded-2xl border border-line bg-surfaceAlt p-2.5 shadow-card">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-charcoalBg">
                  <VisualPlate
                    variant={baseCourse.visualType}
                    alt={baseCourse.title}
                    snippet={baseCourse.codeSnippet}
                    eager
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="border-t border-line bg-surfaceAlt py-20">
          <div className="editorial-container grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="space-y-8 lg:sticky lg:top-28">
                <div>
                  <span className="eyebrow">
                    <span className="eyebrow-dot" />
                    Skills Covered
                  </span>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {baseCourse.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-line bg-white px-4 py-2 font-mono text-xs font-medium text-ink shadow-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-line bg-white p-6 shadow-soft">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                    Learning Outcomes
                  </span>
                  <ul className="mt-4 space-y-3.5">
                    {baseCourse.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-3 text-sm leading-relaxed text-ink">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Curriculum Roadmap
              </span>
              <div ref={syllabusRef} className="relative mt-8 pl-8 sm:pl-10">
                <div className="absolute bottom-3 left-2.5 top-3 w-[2px] bg-line" />
                <div ref={railRef} className="absolute bottom-3 left-2.5 top-3 w-[2px] origin-top bg-accent" />
                <div className="space-y-5">
                  {baseCourse.modules.map((mod, idx) => (
                    <motion.div
                      key={mod.title}
                      initial={{ opacity: 0, x: 14 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                      className="relative rounded-xl border border-line bg-white p-6 shadow-soft"
                    >
                      <span className="absolute -left-[29px] top-7 h-3 w-3 rounded-full border-2 border-accent bg-white sm:-left-[37px]" />
                      <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                        Week {mod.week}
                      </div>
                      <h3 className="mt-2 font-display text-xl font-bold text-ink">
                        0{idx + 1}. {mod.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-body">{mod.summary}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </PageTransition>
=======
    }, 150);
  };

  return (
    <div className="min-h-screen bg-obsidian pt-[76px] text-ivory">
      <div className="editorial-container py-12 sm:py-16">
        <Link
          to="/courses"
          className="link-underline inline-flex min-h-[40px] items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-mutedDark hover:text-ivory"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Programs
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-cobalt">
              <span>{baseCourse.index}</span>
              <span>/</span>
              <span>{baseCourse.category}</span>
            </div>
            <h1 className="mt-4 font-display text-[clamp(2.4rem,5.5vw,4.5rem)] font-bold leading-[0.96] tracking-[-0.035em]">
              {baseCourse.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ivory/80 sm:text-lg">
              {baseCourse.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-4 border-y border-slateLine py-5 font-mono text-xs">
              <span className="inline-flex items-center gap-2 text-ivory">
                <Clock className="h-4 w-4 text-vermilion" /> {liveDuration}
              </span>
              <span className="inline-flex items-center gap-2 text-ivory">
                <Layers className="h-4 w-4 text-cobalt" /> {liveLevel}
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticButton
                onClick={goEnquire}
                className="bg-cobalt px-6 py-3.5 text-sm font-medium text-white hover:bg-cobaltHover"
              >
                Enquire About This Program
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
              <Link
                to="/feedback"
                className="inline-flex min-h-[44px] items-center border border-slateLine px-6 text-sm text-ivory hover:border-ivory"
              >
                Student Feedback
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] w-full overflow-hidden border border-slateLine bg-charcoal">
              <VisualPlate
                variant={baseCourse.visualType}
                alt={baseCourse.title}
                snippet={baseCourse.codeSnippet}
                eager
              />
            </div>
          </div>
        </div>
      </div>

      {/* Skills & Outcomes */}
      <div className="bg-ivory py-20 text-ink">
        <div className="editorial-container grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow text-mutedLight">
              <span className="eyebrow-dot" />
              Skills Covered
            </span>
            <div className="mt-6 flex flex-wrap gap-2">
              {baseCourse.skills.map((skill) => (
                <span
                  key={skill}
                  className="border border-stoneLine bg-white px-4 py-2 font-mono text-xs text-ink"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="mt-10">
              <span className="eyebrow text-mutedLight">
                <span className="eyebrow-dot" />
                Learning Outcomes
              </span>
              <ul className="mt-5 space-y-3.5">
                {baseCourse.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-3 text-sm leading-relaxed text-ink">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="eyebrow text-mutedLight">
              <span className="eyebrow-dot" />
              Curriculum Roadmap
            </span>
            <div className="mt-6 divide-y divide-stoneLine border-y border-stoneLine">
              {baseCourse.modules.map((mod, idx) => (
                <div key={mod.title} className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12">
                  <div className="font-mono text-xs font-medium text-vermilion sm:col-span-3">
                    Week {mod.week}
                  </div>
                  <div className="sm:col-span-9">
                    <div className="font-display text-xl font-bold text-ink">
                      0{idx + 1}. {mod.title}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-mutedLight">{mod.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
  );
}

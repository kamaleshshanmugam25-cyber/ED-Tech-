import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Clock, Layers } from 'lucide-react';
import { COURSES_CONTENT } from '../data/content';
import { api } from '../services/api';
import { VisualPlate } from '../components/common/VisualPlate';
import { MagneticButton } from '../components/common/MagneticButton';
import { Footer } from '../components/footer/Footer';

export function CourseDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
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

  if (!baseCourse) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-obsidian px-6 text-center text-ivory">
        <h1 className="font-display text-3xl font-bold">Program Not Found</h1>
        <p className="mt-2 text-sm text-mutedDark">The requested course slug does not exist.</p>
        <Link to="/courses" className="mt-6 bg-cobalt px-6 py-3 text-sm font-medium text-white">
          Browse All Programs
        </Link>
      </div>
    );
  }

  const goEnquire = () => {
    navigate('/');
    window.setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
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
  );
}

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Loader2, X } from 'lucide-react';
import { gsap, prefersReducedMotion, ScrollTrigger } from '../../animations/gsapConfig';
import { INTERNSHIP_DOMAINS, INTERNSHIP_STAGES } from '../../data/content';
import { api } from '../../services/api';
import { SplitWords } from '../common/SplitWords';
import { VisualPlate } from '../common/VisualPlate';
import { MagneticButton } from '../common/MagneticButton';

export function InternshipSection() {
  const desktopSectionRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState(0);
  const [applyOpen, setApplyOpen] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState(INTERNSHIP_DOMAINS[0]);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    education: '',
    portfolio_url: '',
    motivation: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (!desktopSectionRef.current || prefersReducedMotion()) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      ScrollTrigger.create({
        trigger: desktopSectionRef.current,
        start: 'top top',
        end: () => `+=${INTERNSHIP_STAGES.length * 460}`,
        pin: true,
        anticipatePin: 1,
        scrub: true,
        onUpdate: (self) => {
          const idx = Math.min(
            INTERNSHIP_STAGES.length - 1,
            Math.floor(self.progress * INTERNSHIP_STAGES.length)
          );
          setActiveStage(idx);
        },
      });
    });

    return () => mm.revert();
  }, []);

  const openModal = (domain?: string) => {
    if (domain) setSelectedDomain(domain);
    setError('');
    setSuccessMsg('');
    setApplyOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim() || !form.email.includes('@') || form.phone.trim().length < 7) {
      setError('Please enter your name, a valid email address, and a reachable phone number.');
      return;
    }
    if (form.motivation.trim().length < 10) {
      setError('Please share at least a short sentence about what you want to build.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await api.applyInternship({ ...form, domain: selectedDomain });
      setSuccessMsg(res.message);
      setForm({ name: '', email: '', phone: '', education: '', portfolio_url: '', motivation: '' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit application right now.');
    } finally {
      setSubmitting(false);
    }
  };

  const current = INTERNSHIP_STAGES[activeStage];

  return (
    <section id="internships" className="relative bg-surface text-ink">
      <div className="editorial-container pb-12 pt-24 sm:pt-28 lg:pb-16 lg:pt-36">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              05 / Internship Experience
            </span>
            <SplitWords
              text="Experience Technology Beyond the Classroom."
              highlightWords={['Beyond', 'Classroom']}
              highlightClassName="text-accent"
              className="mt-5 font-display text-[clamp(2.3rem,5vw,4.35rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ink"
            />
          </div>
          <MagneticButton
            onClick={() => openModal()}
            className="rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-white hover:bg-accentHover"
          >
            Apply for Internship
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        </div>

        <div className="mt-10 flex flex-wrap gap-2 border-y border-line py-5">
          {INTERNSHIP_DOMAINS.map((domain) => (
            <button
              key={domain}
              type="button"
              onClick={() => openModal(domain)}
              className="touch-target inline-flex items-center gap-2 rounded-full border border-line bg-surfaceAlt px-4 py-2 font-mono text-xs text-ink transition-colors hover:border-accent hover:bg-accentSoft hover:text-accent"
            >
              <span>{domain}</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
            </button>
          ))}
        </div>
      </div>

      {/* DESKTOP: Pinned scroll storytelling */}
      <div ref={desktopSectionRef} className="hidden min-h-screen items-center border-t border-line bg-surface lg:flex">
        <div className="editorial-container grid grid-cols-12 items-center gap-12 py-16">
          <div className="col-span-5">
            <div className="mb-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-body">
              <span>Internship Journey</span>
              <span className="rounded-full bg-accentSoft px-3 py-1 font-semibold tabular-nums text-accent">
                {current.number} / 0{INTERNSHIP_STAGES.length}
              </span>
            </div>

            <div className="space-y-2">
              {INTERNSHIP_STAGES.map((stage, idx) => {
                const active = idx === activeStage;
                return (
                  <button
                    key={stage.number}
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    className={`w-full rounded-xl border p-5 text-left transition-all duration-300 ${
                      active
                        ? 'border-blue-200 bg-accentSoft/70 text-ink shadow-soft'
                        : 'border-transparent bg-transparent text-body/70 hover:border-line hover:bg-surfaceAlt hover:text-ink'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span className={`font-mono text-xs font-bold ${active ? 'text-accent' : 'text-body/60'}`}>
                        {stage.number}
                      </span>
                      <div className="flex-1">
                        <div className="font-display text-lg font-bold tracking-tight text-ink">
                          {stage.title}
                        </div>
                        {active && (
                          <motion.p
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.28 }}
                            className="mt-2 text-sm leading-relaxed text-body"
                          >
                            {stage.description}
                          </motion.p>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="col-span-7">
            <div className="overflow-hidden rounded-2xl border border-line bg-white p-2.5 shadow-card">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-charcoalBg">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.number}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full"
                  >
                    <VisualPlate variant={current.visual} alt={current.title} />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="flex items-center justify-between gap-4 px-4 py-4">
                <div>
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                    {current.subtitle}
                  </div>
                  <div className="mt-0.5 font-display text-lg font-bold text-ink">
                    {current.title}
                  </div>
                </div>
                <div className="flex flex-wrap justify-end gap-1.5">
                  {current.deliverables.map((d) => (
                    <span
                      key={d}
                      className="rounded-md border border-line bg-surfaceAlt px-2.5 py-1 font-mono text-[10px] text-ink"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-5 h-[3px] w-full overflow-hidden rounded-full bg-line">
              <div
                className="h-full rounded-full bg-accent transition-all duration-300"
                style={{ width: `${((activeStage + 1) / INTERNSHIP_STAGES.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE / TABLET stacked accordion */}
      <div className="editorial-container pb-24 lg:hidden">
        <div className="space-y-3">
          {INTERNSHIP_STAGES.map((stage, idx) => {
            const open = idx === activeStage;
            return (
              <div key={stage.number} className="overflow-hidden rounded-xl border border-line bg-white shadow-soft">
                <button
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <div className="flex items-center gap-4">
                    <span className="rounded-md bg-accentSoft px-2.5 py-1 font-mono text-[10px] font-bold text-accent">
                      {stage.number}
                    </span>
                    <div>
                      <div className="font-display text-lg font-bold text-ink">{stage.title}</div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-body">
                        {stage.subtitle}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-bold text-accent">{open ? '−' : '+'}</span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="overflow-hidden border-t border-line"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-charcoalBg">
                        <VisualPlate variant={stage.visual} alt={stage.title} />
                      </div>
                      <div className="p-5">
                        <p className="text-sm leading-relaxed text-body">{stage.description}</p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {stage.deliverables.map((d) => (
                            <span key={d} className="rounded-md border border-line bg-surfaceAlt px-2.5 py-1 font-mono text-[10px] text-ink">
                              {d}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* Apply Modal */}
      <AnimatePresence>
        {applyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
            onClick={() => setApplyOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="internship-modal-title"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.26 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-line bg-white p-6 text-ink shadow-2xl sm:p-8"
            >
              <div className="mb-6 flex items-start justify-between gap-4 border-b border-line pb-4">
                <div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                    Internship Cohort Application
                  </span>
                  <h3 id="internship-modal-title" className="mt-1 font-display text-2xl font-bold text-ink">
                    Apply for Internship
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setApplyOpen(false)}
                  aria-label="Close modal"
                  className="touch-target inline-flex items-center justify-center rounded-lg border border-line hover:border-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {successMsg ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-accent" />
                  <h4 className="mt-4 font-display text-xl font-bold text-ink">Application Received</h4>
                  <p className="mt-2 text-sm text-body">{successMsg}</p>
                  <button
                    type="button"
                    onClick={() => setApplyOpen(false)}
                    className="mt-6 min-h-[44px] rounded-lg bg-accent px-6 text-sm font-semibold text-white"
                  >
                    Return to Page
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-body">
                      Internship Domain
                    </label>
                    <select
                      value={selectedDomain}
                      onChange={(e) => setSelectedDomain(e.target.value)}
                      className="min-h-[46px] w-full rounded-lg border border-line bg-surfaceAlt px-3.5 text-sm text-ink focus:border-accent focus:bg-white focus:outline-none"
                    >
                      {INTERNSHIP_DOMAINS.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full name *"
                      className="min-h-[46px] w-full rounded-lg border border-line bg-surfaceAlt px-3.5 text-sm text-ink focus:border-accent focus:bg-white focus:outline-none"
                    />
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="Phone number *"
                      className="min-h-[46px] w-full rounded-lg border border-line bg-surfaceAlt px-3.5 text-sm text-ink focus:border-accent focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="Email address *"
                      className="min-h-[46px] w-full rounded-lg border border-line bg-surfaceAlt px-3.5 text-sm text-ink focus:border-accent focus:bg-white focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      value={form.education}
                      onChange={(e) => setForm({ ...form, education: e.target.value })}
                      placeholder="Education / Year *"
                      className="min-h-[46px] w-full rounded-lg border border-line bg-surfaceAlt px-3.5 text-sm text-ink focus:border-accent focus:bg-white focus:outline-none"
                    />
                  </div>
                  <input
                    type="url"
                    value={form.portfolio_url}
                    onChange={(e) => setForm({ ...form, portfolio_url: e.target.value })}
                    placeholder="GitHub / Portfolio URL (optional)"
                    className="min-h-[46px] w-full rounded-lg border border-line bg-surfaceAlt px-3.5 text-sm text-ink focus:border-accent focus:bg-white focus:outline-none"
                  />
                  <textarea
                    required
                    rows={3}
                    value={form.motivation}
                    onChange={(e) => setForm({ ...form, motivation: e.target.value })}
                    placeholder="What would you like to build? *"
                    className="w-full rounded-lg border border-line bg-surfaceAlt px-3.5 py-3 text-sm text-ink focus:border-accent focus:bg-white focus:outline-none"
                  />

                  {error && (
                    <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-accent text-sm font-semibold text-white hover:bg-accentHover disabled:opacity-60"
                  >
                    {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                    Submit Application
                    {!submitting && <ArrowUpRight className="h-4 w-4" />}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

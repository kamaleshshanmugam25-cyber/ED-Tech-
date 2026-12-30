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

<<<<<<< HEAD
=======
  // Desktop pinned scroll storytelling
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
  useEffect(() => {
    if (!desktopSectionRef.current || prefersReducedMotion()) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      ScrollTrigger.create({
        trigger: desktopSectionRef.current,
        start: 'top top',
<<<<<<< HEAD
        end: () => `+=${INTERNSHIP_STAGES.length * 460}`,
=======
        end: () => `+=${INTERNSHIP_STAGES.length * 480}`,
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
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
<<<<<<< HEAD
      const res = await api.applyInternship({ ...form, domain: selectedDomain });
=======
      const res = await api.applyInternship({
        ...form,
        domain: selectedDomain,
      });
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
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
<<<<<<< HEAD
    <section id="internships" className="relative bg-surface text-ink">
      <div className="editorial-container pb-12 pt-24 sm:pt-28 lg:pb-16 lg:pt-36">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="eyebrow">
=======
    <section id="internships" className="relative bg-ivory text-ink">
      {/* Intro & domains band */}
      <div className="editorial-container pb-12 pt-24 sm:pt-28 lg:pb-16 lg:pt-36">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="eyebrow text-mutedLight">
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
              <span className="eyebrow-dot" />
              05 / Internship Experience
            </span>
            <SplitWords
              text="Experience Technology Beyond the Classroom."
              highlightWords={['Beyond', 'Classroom']}
<<<<<<< HEAD
              highlightClassName="text-accent"
              className="mt-5 font-display text-[clamp(2.3rem,5vw,4.35rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ink"
=======
              highlightClassName="text-cobalt"
              className="mt-5 font-display text-[clamp(2.3rem,5vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.035em]"
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
            />
          </div>
          <MagneticButton
            onClick={() => openModal()}
<<<<<<< HEAD
            className="rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-white hover:bg-accentHover"
=======
            className="bg-obsidian px-6 py-3.5 text-sm font-medium text-ivory hover:bg-cobalt"
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
          >
            Apply for Internship
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        </div>

<<<<<<< HEAD
        <div className="mt-10 flex flex-wrap gap-2 border-y border-line py-5">
=======
        {/* Domains rail */}
        <div className="mt-10 flex flex-wrap gap-2 border-y border-stoneLine py-5">
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
          {INTERNSHIP_DOMAINS.map((domain) => (
            <button
              key={domain}
              type="button"
              onClick={() => openModal(domain)}
<<<<<<< HEAD
              className="touch-target inline-flex items-center gap-2 rounded-full border border-line bg-surfaceAlt px-4 py-2 font-mono text-xs text-ink transition-colors hover:border-accent hover:bg-accentSoft hover:text-accent"
=======
              className="touch-target inline-flex items-center gap-2 border border-stoneLine bg-sand/70 px-4 py-2 font-mono text-xs text-ink transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white active:bg-cobalt active:text-white"
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
            >
              <span>{domain}</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
            </button>
          ))}
        </div>
      </div>

      {/* DESKTOP: Pinned scroll storytelling */}
<<<<<<< HEAD
      <div ref={desktopSectionRef} className="hidden min-h-screen items-center border-t border-line bg-surface lg:flex">
        <div className="editorial-container grid grid-cols-12 items-center gap-12 py-16">
          <div className="col-span-5">
            <div className="mb-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-body">
              <span>Internship Journey</span>
              <span className="rounded-full bg-accentSoft px-3 py-1 font-semibold tabular-nums text-accent">
=======
      <div
        ref={desktopSectionRef}
        className="hidden min-h-screen items-center border-t border-stoneLine bg-ivory lg:flex"
      >
        <div className="editorial-container grid grid-cols-12 items-center gap-12 py-16">
          <div className="col-span-5">
            <div className="mb-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-mutedLight">
              <span>Internship Journey</span>
              <span className="tabular-nums text-ink">
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                {current.number} / 0{INTERNSHIP_STAGES.length}
              </span>
            </div>

<<<<<<< HEAD
            <div className="space-y-2">
=======
            <div className="space-y-1 border-t border-stoneLine">
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
              {INTERNSHIP_STAGES.map((stage, idx) => {
                const active = idx === activeStage;
                return (
                  <button
                    key={stage.number}
                    type="button"
                    onClick={() => setActiveStage(idx)}
<<<<<<< HEAD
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
=======
                    className={`group flex w-full items-start gap-5 border-b border-stoneLine py-5 text-left transition-colors ${
                      active ? 'opacity-100' : 'opacity-45 hover:opacity-80'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-semibold ${
                        active ? 'text-vermilion' : 'text-mutedLight'
                      }`}
                    >
                      {stage.number}
                    </span>
                    <div className="flex-1">
                      <div className="font-display text-xl font-bold tracking-tight text-ink">
                        {stage.title}
                      </div>
                      {active && (
                        <motion.p
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                          className="mt-2 text-sm leading-relaxed text-mutedLight"
                        >
                          {stage.description}
                        </motion.p>
                      )}
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="col-span-7">
<<<<<<< HEAD
            <div className="overflow-hidden rounded-2xl border border-line bg-white p-2.5 shadow-card">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-charcoalBg">
=======
            <div className="relative overflow-hidden border border-stoneLine bg-sand">
              <div className="aspect-[16/10] w-full overflow-hidden">
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.number}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
<<<<<<< HEAD
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
=======
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                    className="h-full w-full"
                  >
                    <VisualPlate variant={current.visual} alt={current.title} />
                  </motion.div>
                </AnimatePresence>
              </div>
<<<<<<< HEAD
              <div className="flex items-center justify-between gap-4 px-4 py-4">
                <div>
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                    {current.subtitle}
                  </div>
                  <div className="mt-0.5 font-display text-lg font-bold text-ink">
=======
              <div className="flex items-center justify-between gap-4 border-t border-stoneLine bg-ivory px-6 py-5">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-cobalt">
                    {current.subtitle}
                  </div>
                  <div className="mt-1 font-display text-lg font-semibold text-ink">
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                    {current.title}
                  </div>
                </div>
                <div className="flex flex-wrap justify-end gap-1.5">
                  {current.deliverables.map((d) => (
                    <span
                      key={d}
<<<<<<< HEAD
                      className="rounded-md border border-line bg-surfaceAlt px-2.5 py-1 font-mono text-[10px] text-ink"
=======
                      className="border border-stoneLine bg-sand px-2.5 py-1 font-mono text-[10px] text-ink"
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>
<<<<<<< HEAD
            <div className="mt-5 h-[3px] w-full overflow-hidden rounded-full bg-line">
              <div
                className="h-full rounded-full bg-accent transition-all duration-300"
=======
            {/* Linear stage bar */}
            <div className="mt-4 h-[2px] w-full bg-stoneLine">
              <div
                className="h-full bg-cobalt transition-all duration-300"
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                style={{ width: `${((activeStage + 1) / INTERNSHIP_STAGES.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

<<<<<<< HEAD
      {/* MOBILE / TABLET stacked accordion */}
      <div className="editorial-container pb-24 lg:hidden">
        <div className="space-y-3">
          {INTERNSHIP_STAGES.map((stage, idx) => {
            const open = idx === activeStage;
            return (
              <div key={stage.number} className="overflow-hidden rounded-xl border border-line bg-white shadow-soft">
=======
      {/* MOBILE / TABLET: Vertically stacked interactive stages (never traps scroll) */}
      <div className="editorial-container pb-24 lg:hidden">
        <div className="space-y-4">
          {INTERNSHIP_STAGES.map((stage, idx) => {
            const open = idx === activeStage;
            return (
              <div key={stage.number} className="overflow-hidden border border-stoneLine bg-ivory">
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                <button
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <div className="flex items-center gap-4">
<<<<<<< HEAD
                    <span className="rounded-md bg-accentSoft px-2.5 py-1 font-mono text-[10px] font-bold text-accent">
=======
                    <span className="font-mono text-xs font-semibold text-vermilion">
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                      {stage.number}
                    </span>
                    <div>
                      <div className="font-display text-lg font-bold text-ink">{stage.title}</div>
<<<<<<< HEAD
                      <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-body">
=======
                      <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-mutedLight">
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                        {stage.subtitle}
                      </div>
                    </div>
                  </div>
<<<<<<< HEAD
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
=======
                  <span className="font-mono text-xs text-cobalt">{open ? '−' : '+'}</span>
                </button>
                {open && (
                  <div className="border-t border-stoneLine">
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <VisualPlate variant={stage.visual} alt={stage.title} />
                    </div>
                    <div className="p-5">
                      <p className="text-sm leading-relaxed text-mutedLight">{stage.description}</p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {stage.deliverables.map((d) => (
                          <span
                            key={d}
                            className="border border-stoneLine bg-sand px-2.5 py-1 font-mono text-[10px] text-ink"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
              </div>
            );
          })}
        </div>
      </div>

<<<<<<< HEAD
      {/* Apply Modal */}
=======
      {/* Apply for Internship Modal */}
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
      <AnimatePresence>
        {applyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
<<<<<<< HEAD
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
=======
            className="fixed inset-0 z-[90] flex items-center justify-center bg-obsidian/80 p-4 backdrop-blur-sm"
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
            onClick={() => setApplyOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="internship-modal-title"
<<<<<<< HEAD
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
=======
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="max-h-[90vh] w-full max-w-xl overflow-y-auto border border-stoneLine bg-ivory p-6 text-ink shadow-2xl sm:p-8"
            >
              <div className="mb-6 flex items-start justify-between gap-4 border-b border-stoneLine pb-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-vermilion">
                    Internship Cohort Application
                  </span>
                  <h3 id="internship-modal-title" className="mt-1 font-display text-2xl font-bold">
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                    Apply for Internship
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setApplyOpen(false)}
                  aria-label="Close modal"
<<<<<<< HEAD
                  className="touch-target inline-flex items-center justify-center rounded-lg border border-line hover:border-ink"
=======
                  className="touch-target inline-flex items-center justify-center border border-stoneLine hover:border-ink"
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {successMsg ? (
                <div className="py-8 text-center">
<<<<<<< HEAD
                  <CheckCircle2 className="mx-auto h-12 w-12 text-accent" />
                  <h4 className="mt-4 font-display text-xl font-bold text-ink">Application Received</h4>
                  <p className="mt-2 text-sm text-body">{successMsg}</p>
                  <button
                    type="button"
                    onClick={() => setApplyOpen(false)}
                    className="mt-6 min-h-[44px] rounded-lg bg-accent px-6 text-sm font-semibold text-white"
=======
                  <CheckCircle2 className="mx-auto h-12 w-12 text-cobalt" />
                  <h4 className="mt-4 font-display text-xl font-bold">Application Received</h4>
                  <p className="mt-2 text-sm text-mutedLight">{successMsg}</p>
                  <button
                    type="button"
                    onClick={() => setApplyOpen(false)}
                    className="mt-6 min-h-[44px] bg-obsidian px-6 text-sm font-medium text-ivory"
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                  >
                    Return to Page
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
<<<<<<< HEAD
                    <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-body">
=======
                    <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-mutedLight">
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                      Internship Domain
                    </label>
                    <select
                      value={selectedDomain}
                      onChange={(e) => setSelectedDomain(e.target.value)}
<<<<<<< HEAD
                      className="min-h-[46px] w-full rounded-lg border border-line bg-surfaceAlt px-3.5 text-sm text-ink focus:border-accent focus:bg-white focus:outline-none"
                    >
                      {INTERNSHIP_DOMAINS.map((d) => (
                        <option key={d} value={d}>{d}</option>
=======
                      className="min-h-[46px] w-full border border-stoneLine bg-white px-3.5 text-sm text-ink focus:border-cobalt focus:outline-none"
                    >
                      {INTERNSHIP_DOMAINS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
<<<<<<< HEAD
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
=======
                    <div>
                      <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-mutedLight">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="min-h-[46px] w-full border border-stoneLine bg-white px-3.5 text-sm focus:border-cobalt focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-mutedLight">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 ..."
                        className="min-h-[46px] w-full border border-stoneLine bg-white px-3.5 text-sm focus:border-cobalt focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-mutedLight">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="min-h-[46px] w-full border border-stoneLine bg-white px-3.5 text-sm focus:border-cobalt focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-mutedLight">
                        Education / Year *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.education}
                        onChange={(e) => setForm({ ...form, education: e.target.value })}
                        placeholder="B.Tech CSE, Final Year"
                        className="min-h-[46px] w-full border border-stoneLine bg-white px-3.5 text-sm focus:border-cobalt focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-mutedLight">
                      GitHub / Portfolio (Optional)
                    </label>
                    <input
                      type="url"
                      value={form.portfolio_url}
                      onChange={(e) => setForm({ ...form, portfolio_url: e.target.value })}
                      placeholder="https://github.com/username"
                      className="min-h-[46px] w-full border border-stoneLine bg-white px-3.5 text-sm focus:border-cobalt focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-mutedLight">
                      What would you like to build? *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={form.motivation}
                      onChange={(e) => setForm({ ...form, motivation: e.target.value })}
                      placeholder="Share your learning goals and domain interest..."
                      className="w-full border border-stoneLine bg-white px-3.5 py-3 text-sm focus:border-cobalt focus:outline-none"
                    />
                  </div>

                  {error && (
                    <div className="border border-vermilion/40 bg-vermilion/10 px-3.5 py-2.5 text-xs text-ink">
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
<<<<<<< HEAD
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-accent text-sm font-semibold text-white hover:bg-accentHover disabled:opacity-60"
                  >
                    {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                    Submit Application
                    {!submitting && <ArrowUpRight className="h-4 w-4" />}
=======
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 bg-cobalt text-sm font-medium text-white transition-colors hover:bg-cobaltHover disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Submit Application
                        <ArrowUpRight className="h-4 w-4" />
                      </>
                    )}
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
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

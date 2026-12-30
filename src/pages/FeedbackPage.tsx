import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Loader2, ShieldCheck, Star } from 'lucide-react';
import { INTERNSHIP_DOMAINS } from '../data/content';
import { api } from '../services/api';
import { PageTransition } from '../components/common/PageTransition';
import { MagneticButton } from '../components/common/MagneticButton';
import { Footer } from '../components/footer/Footer';

export function FeedbackPage() {
  const [form, setForm] = useState({
    student_name: '',
    email: '',
    internship_domain: INTERNSHIP_DOMAINS[0],
    trainer_name: '',
    overall_rating: 5,
    learning_experience: '',
    trainer_support: '',
    project_experience: '',
    suggestions: '',
    would_recommend: 'yes' as 'yes' | 'no' | 'maybe',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (form.student_name.trim().length < 2) return setError('Please enter your name.');
    if (!form.email.includes('@')) return setError('Please enter a valid email address.');
    if (form.trainer_name.trim().length < 2) return setError('Please enter your trainer or mentor name.');
    if (form.learning_experience.trim().length < 10)
      return setError('Please share at least 10 characters about your learning experience.');

    setSubmitting(true);
    try {
      const res = await api.submitFeedback(form);
      setSuccess(res.message);
      setForm({
        student_name: '',
        email: '',
        internship_domain: INTERNSHIP_DOMAINS[0],
        trainer_name: '',
        overall_rating: 5,
        learning_experience: '',
        trainer_support: '',
        project_experience: '',
        suggestions: '',
        would_recommend: 'yes',
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit feedback right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-surfaceAlt pt-[72px] text-ink">
        <div className="editorial-container py-16 sm:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Student Feedback
              </span>
              <h1 className="mt-5 font-display text-[clamp(2.3rem,5vw,4.2rem)] font-bold leading-[0.96] tracking-[-0.035em] text-ink">
                Help Us Sharpen <span className="text-accent">Every Cohort.</span>
              </h1>
              <p className="mt-5 text-base leading-relaxed text-body">
                Share candid feedback about your learning experience, trainer mentorship, and
                project work. Your private details are stored securely and only visible to
                authorized administrators.
              </p>
              <div className="mt-8 flex items-start gap-3 rounded-xl border border-blue-100 bg-accentSoft p-5">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div className="text-xs leading-relaxed text-ink">
                  <strong>Privacy notice:</strong> Your email address, internal suggestions, and
                  ratings are never exposed publicly. Feedback is only featured on the homepage
                  after explicit administrator review.
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-line bg-white p-6 shadow-card sm:p-10">
                {success ? (
                  <motion.div initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="py-14 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-accent" />
                    <h2 className="mt-4 font-display text-2xl font-bold text-ink">Feedback Submitted</h2>
                    <p className="mx-auto mt-2 max-w-md text-sm text-body">{success}</p>
                    <button
                      type="button"
                      onClick={() => setSuccess('')}
                      className="mt-6 min-h-[44px] rounded-lg bg-accent px-6 text-sm font-semibold text-white"
                    >
                      Submit Another Response
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-body">
                          Student Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.student_name}
                          onChange={(e) => setForm({ ...form, student_name: e.target.value })}
                          placeholder="Your full name"
                          className="min-h-[48px] w-full rounded-lg border border-line bg-surfaceAlt px-4 text-sm text-ink focus:border-accent focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-body">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@example.com"
                          className="min-h-[48px] w-full rounded-lg border border-line bg-surfaceAlt px-4 text-sm text-ink focus:border-accent focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-body">
                          Internship Domain *
                        </label>
                        <select
                          value={form.internship_domain}
                          onChange={(e) => setForm({ ...form, internship_domain: e.target.value })}
                          className="min-h-[48px] w-full rounded-lg border border-line bg-surfaceAlt px-4 text-sm text-ink focus:border-accent focus:bg-white focus:outline-none"
                        >
                          {INTERNSHIP_DOMAINS.map((d) => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-body">
                          Trainer / Mentor Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.trainer_name}
                          onChange={(e) => setForm({ ...form, trainer_name: e.target.value })}
                          placeholder="Name of your mentor"
                          className="min-h-[48px] w-full rounded-lg border border-line bg-surfaceAlt px-4 text-sm text-ink focus:border-accent focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block font-mono text-[11px] uppercase tracking-[0.12em] text-body">
                        Overall Rating * ({form.overall_rating} / 5)
                      </label>
                      <div className="flex items-center gap-2">
                        {[1, 2, 3, 4, 5].map((rating) => (
                          <motion.button
                            key={rating}
                            type="button"
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setForm({ ...form, overall_rating: rating })}
                            aria-label={`Rate ${rating} out of 5`}
                            className={`touch-target inline-flex items-center justify-center rounded-lg border transition-colors ${
                              rating <= form.overall_rating
                                ? 'border-accent bg-accentSoft text-accent'
                                : 'border-line bg-white text-zinc-400'
                            }`}
                          >
                            <Star className={`h-5 w-5 ${rating <= form.overall_rating ? 'fill-accent' : ''}`} />
                          </motion.button>
                        ))}
                      </div>
                    </div>

                    <textarea
                      rows={3}
                      required
                      value={form.learning_experience}
                      onChange={(e) => setForm({ ...form, learning_experience: e.target.value })}
                      placeholder="Learning experience — what stood out about the sessions? *"
                      className="w-full rounded-lg border border-line bg-surfaceAlt px-4 py-3 text-sm text-ink focus:border-accent focus:bg-white focus:outline-none"
                    />

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <textarea
                        rows={3}
                        required
                        value={form.trainer_support}
                        onChange={(e) => setForm({ ...form, trainer_support: e.target.value })}
                        placeholder="Trainer support & code reviews *"
                        className="w-full rounded-lg border border-line bg-surfaceAlt px-4 py-3 text-sm text-ink focus:border-accent focus:bg-white focus:outline-none"
                      />
                      <textarea
                        rows={3}
                        required
                        value={form.project_experience}
                        onChange={(e) => setForm({ ...form, project_experience: e.target.value })}
                        placeholder="Project experience & build *"
                        className="w-full rounded-lg border border-line bg-surfaceAlt px-4 py-3 text-sm text-ink focus:border-accent focus:bg-white focus:outline-none"
                      />
                    </div>

                    <textarea
                      rows={2}
                      value={form.suggestions}
                      onChange={(e) => setForm({ ...form, suggestions: e.target.value })}
                      placeholder="Suggestions for improvement (optional)"
                      className="w-full rounded-lg border border-line bg-surfaceAlt px-4 py-3 text-sm text-ink focus:border-accent focus:bg-white focus:outline-none"
                    />

                    <div>
                      <label className="mb-2 block font-mono text-[11px] uppercase tracking-[0.12em] text-body">
                        Would you recommend Ed-Tech Academy? *
                      </label>
                      <div className="flex flex-wrap gap-3">
                        {(['yes', 'maybe', 'no'] as const).map((choice) => (
                          <button
                            key={choice}
                            type="button"
                            onClick={() => setForm({ ...form, would_recommend: choice })}
                            className={`min-h-[44px] rounded-lg border px-5 font-mono text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                              form.would_recommend === choice
                                ? 'border-accent bg-accent text-white'
                                : 'border-line bg-white text-ink hover:border-ink'
                            }`}
                          >
                            {choice}
                          </button>
                        ))}
                      </div>
                    </div>

                    {error && (
                      <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
                        {error}
                      </div>
                    )}

                    <MagneticButton
                      type="submit"
                      disabled={submitting}
                      className="w-full rounded-lg bg-accent py-3.5 text-sm font-semibold text-white hover:bg-accentHover disabled:opacity-60"
                    >
                      {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                      Submit Feedback
                      {!submitting && <ArrowUpRight className="h-4 w-4" />}
                    </MagneticButton>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </PageTransition>
  );
}

import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Loader2, Mail, MessageCircle, Phone } from 'lucide-react';
import { COURSES_CONTENT, INTERNSHIP_DOMAINS } from '../../data/content';
import { api } from '../../services/api';
import { SplitWords } from '../common/SplitWords';
import { MagneticButton } from '../common/MagneticButton';

export function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    program: COURSES_CONTENT[0].title,
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
<<<<<<< HEAD
    if (form.name.trim().length < 2) return setError('Please enter your full name.');
    if (!form.email.includes('@')) return setError('Please enter a valid email address.');
    if (form.phone.trim().length < 7) return setError('Please provide a valid phone number.');
    if (form.message.trim().length < 10) return setError('Please write a short message (at least 10 characters).');
=======
    if (form.name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!form.email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.phone.trim().length < 7) {
      setError('Please provide a valid phone number.');
      return;
    }
    if (form.message.trim().length < 10) {
      setError('Please write a short message (at least 10 characters).');
      return;
    }
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69

    setSubmitting(true);
    try {
      const res = await api.submitEnquiry(form);
      setSuccess(res.message);
<<<<<<< HEAD
      setForm({ name: '', email: '', phone: '', program: COURSES_CONTENT[0].title, message: '' });
=======
      setForm({
        name: '',
        email: '',
        phone: '',
        program: COURSES_CONTENT[0].title,
        message: '',
      });
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send your enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
<<<<<<< HEAD
    <section id="contact" className="relative border-t border-line bg-surfaceAlt py-24 text-ink sm:py-28 lg:py-36">
      <div className="editorial-container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              11 / Contact &amp; Enquiry
=======
    <section id="contact" className="relative bg-ivory py-24 text-ink sm:py-28 lg:py-36">
      <div className="hairline-grid-light pointer-events-none absolute inset-0" />
      <div className="editorial-container relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left info column */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <span className="eyebrow text-mutedLight">
              <span className="eyebrow-dot" />
              12 / Contact &amp; Enquiry
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
            </span>
            <SplitWords
              text="Your Next Chapter Starts Here."
              highlightWords={['Next', 'Chapter']}
<<<<<<< HEAD
              highlightClassName="text-accent"
              className="mt-5 font-display text-[clamp(2.3rem,5vw,4.2rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ink"
            />
            <p className="mt-6 max-w-md text-base leading-relaxed text-body">
=======
              highlightClassName="text-cobalt"
              className="mt-5 font-display text-[clamp(2.3rem,5vw,4.2rem)] font-bold leading-[0.98] tracking-[-0.035em]"
            />
            <p className="mt-6 max-w-md text-base leading-relaxed text-mutedLight">
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
              Ask about upcoming cohorts, syllabus depth, internship tracks, or schedule a guidance
              call with our team.
            </p>

<<<<<<< HEAD
            <div className="mt-10 space-y-4 border-t border-line pt-8">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accentSoft text-accent">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-body">Email</div>
                  <a href="mailto:info@edtechacademy.edu" className="mt-0.5 block font-display text-base font-semibold text-ink hover:text-accent">
                    info@edtechacademy.edu
                  </a>
                  <div className="font-mono text-[10px] text-body">Official admissions &amp; enquiry desk</div>
=======
            <div className="mt-10 space-y-4 border-t border-stoneLine pt-8">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-stoneLine bg-sand">
                  <Mail className="h-4 w-4 text-cobalt" />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-mutedLight">
                    Email
                  </div>
                  <div className="mt-0.5 font-display text-base font-medium text-ink">
                    admissions@vdratacademy.edu
                  </div>
                  <div className="font-mono text-[10px] text-mutedLight">
                    Configure with your official academy email
                  </div>
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                </div>
              </div>

              <div className="flex items-start gap-4">
<<<<<<< HEAD
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accentSoft text-accent">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-body">
                    Admissions Desk
                  </div>
                  <a href="tel:+919944548333" className="mt-0.5 block font-display text-base font-semibold text-ink hover:text-accent">
                    +91 99445 48333
                  </a>
                  <div className="font-mono text-[10px] text-body">Mon–Fri · 9:00 AM – 6:00 PM IST</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accentSoft font-mono text-[10px] font-bold text-accent">
                  HQ
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-body">
                    Trichy Campus
                  </div>
                  <div className="mt-0.5 text-sm font-medium leading-relaxed text-ink">
                    No. 30, Chennai - Theni Highway, Mannarpuram,<br />
                    Tiruchirappalli, Tamil Nadu – 620020
=======
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-stoneLine bg-sand">
                  <Phone className="h-4 w-4 text-vermilion" />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-mutedLight">
                    Admissions Desk
                  </div>
                  <div className="mt-0.5 font-display text-base font-medium text-ink">
                    +91 00000 00000 (Placeholder)
                  </div>
                  <div className="font-mono text-[10px] text-mutedLight">
                    Replace with your verified contact number
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                  </div>
                </div>
              </div>
            </div>
          </div>

<<<<<<< HEAD
          <div className="mt-10">
            <a
              href="https://wa.me/919944548333?text=Hello%20Ed-Tech%20Academy%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20programs."
              target="_blank"
              rel="noreferrer noopener"
              className="touch-target inline-flex items-center gap-2.5 rounded-lg border border-ink bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-accent hover:bg-accent"
            >
              <MessageCircle className="h-4 w-4" />
=======
          <div className="mt-10 border-t border-stoneLine pt-6">
            <a
              href="https://wa.me/?text=Hello%20VDRAT%20Academy%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20programs."
              target="_blank"
              rel="noreferrer noopener"
              className="touch-target inline-flex items-center gap-2.5 border border-ink bg-ink px-5 py-3 text-sm font-medium text-ivory transition-colors hover:border-cobalt hover:bg-cobalt"
            >
              <MessageCircle className="h-4 w-4 text-vermilion" />
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
              Chat on WhatsApp
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

<<<<<<< HEAD
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-line bg-white p-6 shadow-card sm:p-10">
            {success ? (
              <div className="py-12 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-accent" />
                <h3 className="mt-4 font-display text-2xl font-bold text-ink">Enquiry Sent</h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-body">{success}</p>
                <button
                  type="button"
                  onClick={() => setSuccess('')}
                  className="mt-6 min-h-[44px] rounded-lg bg-accent px-6 text-sm font-semibold text-white"
=======
        {/* Right validated enquiry form */}
        <div className="lg:col-span-7">
          <div className="border border-stoneLine bg-white p-6 shadow-sm sm:p-10">
            {success ? (
              <div className="py-12 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-cobalt" />
                <h3 className="mt-4 font-display text-2xl font-bold text-ink">Enquiry Sent</h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-mutedLight">{success}</p>
                <button
                  type="button"
                  onClick={() => setSuccess('')}
                  className="mt-6 min-h-[44px] bg-obsidian px-6 text-sm font-medium text-ivory hover:bg-cobalt"
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
<<<<<<< HEAD
                    <label htmlFor="contact-name" className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-body">
=======
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-mutedLight"
                    >
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full name"
<<<<<<< HEAD
                      className="min-h-[48px] w-full rounded-lg border border-line bg-surfaceAlt px-4 text-sm text-ink focus:border-accent focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-body">
=======
                      className="min-h-[48px] w-full border border-stoneLine bg-ivory/60 px-4 text-sm text-ink focus:border-cobalt focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-mutedLight"
                    >
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
<<<<<<< HEAD
                      className="min-h-[48px] w-full rounded-lg border border-line bg-surfaceAlt px-4 text-sm text-ink focus:border-accent focus:bg-white focus:outline-none"
=======
                      className="min-h-[48px] w-full border border-stoneLine bg-ivory/60 px-4 text-sm text-ink focus:border-cobalt focus:bg-white focus:outline-none"
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
<<<<<<< HEAD
                    <label htmlFor="contact-phone" className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-body">
=======
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-mutedLight"
                    >
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                      Phone *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 ..."
<<<<<<< HEAD
                      className="min-h-[48px] w-full rounded-lg border border-line bg-surfaceAlt px-4 text-sm text-ink focus:border-accent focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-program" className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-body">
=======
                      className="min-h-[48px] w-full border border-stoneLine bg-ivory/60 px-4 text-sm text-ink focus:border-cobalt focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-program"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-mutedLight"
                    >
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                      Interested Program *
                    </label>
                    <select
                      id="contact-program"
                      value={form.program}
                      onChange={(e) => setForm({ ...form, program: e.target.value })}
<<<<<<< HEAD
                      className="min-h-[48px] w-full rounded-lg border border-line bg-surfaceAlt px-4 text-sm text-ink focus:border-accent focus:bg-white focus:outline-none"
                    >
                      <optgroup label="Core Programs">
                        {COURSES_CONTENT.map((c) => (
                          <option key={c.slug} value={c.title}>{c.title}</option>
=======
                      className="min-h-[48px] w-full border border-stoneLine bg-ivory/60 px-4 text-sm text-ink focus:border-cobalt focus:bg-white focus:outline-none"
                    >
                      <optgroup label="Core Programs">
                        {COURSES_CONTENT.map((c) => (
                          <option key={c.slug} value={c.title}>
                            {c.title}
                          </option>
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                        ))}
                      </optgroup>
                      <optgroup label="Internship Tracks">
                        {INTERNSHIP_DOMAINS.map((d) => (
<<<<<<< HEAD
                          <option key={d} value={d}>{d}</option>
=======
                          <option key={d} value={d}>
                            {d}
                          </option>
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                        ))}
                      </optgroup>
                    </select>
                  </div>
                </div>

                <div>
<<<<<<< HEAD
                  <label htmlFor="contact-message" className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-body">
=======
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-mutedLight"
                  >
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us your background, preferred track, or questions..."
<<<<<<< HEAD
                    className="w-full rounded-lg border border-line bg-surfaceAlt px-4 py-3 text-sm text-ink focus:border-accent focus:bg-white focus:outline-none"
=======
                    className="w-full border border-stoneLine bg-ivory/60 px-4 py-3 text-sm text-ink focus:border-cobalt focus:bg-white focus:outline-none"
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                  />
                </div>

                {error && (
<<<<<<< HEAD
                  <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
=======
                  <div
                    role="alert"
                    className="border border-vermilion/40 bg-vermilion/10 px-4 py-3 text-xs font-medium text-ink"
                  >
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                    {error}
                  </div>
                )}

                <MagneticButton
                  type="submit"
                  disabled={submitting}
<<<<<<< HEAD
                  className="w-full rounded-lg bg-accent py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-accentHover disabled:opacity-60"
                >
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  Send Enquiry
                  {!submitting && <ArrowUpRight className="h-4 w-4" />}
=======
                  className="w-full bg-cobalt py-3.5 text-sm font-semibold text-white hover:bg-cobaltHover disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Enquiry...
                    </>
                  ) : (
                    <>
                      Send Enquiry
                      <ArrowUpRight className="h-4 w-4" />
                    </>
                  )}
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
                </MagneticButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

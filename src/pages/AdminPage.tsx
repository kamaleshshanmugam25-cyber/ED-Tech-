import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  LogOut,
  Search,
  Star,
  Trash2,
} from 'lucide-react';
import { INTERNSHIP_DOMAINS } from '../data/content';
import { api, getStoredToken, setStoredToken } from '../services/api';
import { PageTransition } from '../components/common/PageTransition';
import type {
  AcademyStat,
  AdminOverview,
  ApiCourse,
  EnquiryRecord,
  FeedbackRecord,
  InternshipApplicationRecord,
} from '../types';

type Tab = 'feedback' | 'enquiries' | 'internships' | 'settings';

export function AdminPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [adminUser, setAdminUser] = useState<{ email: string; name: string } | null>(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState<Tab>('feedback');
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [feedback, setFeedback] = useState<FeedbackRecord[]>([]);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [internships, setInternships] = useState<InternshipApplicationRecord[]>([]);
  const [courses, setCourses] = useState<ApiCourse[]>([]);
  const [stats, setStats] = useState<AcademyStat[]>([]);

  const [search, setSearch] = useState('');
  const [domainFilter, setDomainFilter] = useState('');
  const [loadingData, setLoadingData] = useState(false);
  const [notice, setNotice] = useState('');

  const loadAll = useCallback(async () => {
    setLoadingData(true);
    try {
      const [ov, fb, enq, ints, crs, sts] = await Promise.all([
        api.getOverview(),
        api.listFeedback({ search, domain: domainFilter }),
        api.listEnquiries(),
        api.listInternships(),
        api.getCourses(),
        api.getStats(),
      ]);
      setOverview(ov);
      setFeedback(fb);
      setEnquiries(enq);
      setInternships(ints);
      setCourses(crs);
      setStats(sts);
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Unable to load admin data.');
    } finally {
      setLoadingData(false);
    }
  }, [search, domainFilter]);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!getStoredToken()) {
      setAuthChecked(true);
      return;
    }
    api
      .me()
      .then((me) => setAdminUser({ email: me.email, name: me.name }))
      .catch(() => setStoredToken(null))
      .finally(() => setAuthChecked(true));
  }, []);

  useEffect(() => {
    if (adminUser) loadAll();
  }, [adminUser, loadAll]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const res = await api.login(email, password);
      setStoredToken(res.access_token);
      setAdminUser(res.admin);
      setPassword('');
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setLoggingIn(false);
    }
  };

  const showNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(''), 3000);
  };

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surfaceAlt text-ink">
        <Loader2 className="h-6 w-6 animate-spin text-accent" />
      </div>
    );
  }

  if (!adminUser) {
    return (
      <PageTransition>
        <div className="flex min-h-screen items-center justify-center bg-surfaceAlt px-5 pt-[72px] text-ink">
          <div className="w-full max-w-md rounded-2xl border border-line bg-white p-8 shadow-card sm:p-10">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
              <Lock className="h-4 w-4" />
              Protected Admin Portal
            </div>
            <h1 className="mt-4 font-display text-3xl font-bold text-ink">Ed-Tech Academy Admin</h1>
            <p className="mt-2 text-sm text-body">
              Sign in to review feedback, manage enquiries, edit course durations, and update
              academy metrics.
            </p>
            <form onSubmit={handleLogin} className="mt-8 space-y-4">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Admin email"
                className="min-h-[48px] w-full rounded-lg border border-line bg-surfaceAlt px-4 text-sm text-ink focus:border-accent focus:bg-white focus:outline-none"
              />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="min-h-[48px] w-full rounded-lg border border-line bg-surfaceAlt px-4 text-sm text-ink focus:border-accent focus:bg-white focus:outline-none"
              />
              {loginError && (
                <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">
                  {loginError}
                </div>
              )}
              <button
                type="submit"
                disabled={loggingIn}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-accent text-sm font-semibold text-white hover:bg-accentHover disabled:opacity-60"
              >
                {loggingIn ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                Sign In
              </button>
            </form>
          </div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-surfaceAlt pb-24 pt-[100px] text-ink">
        <div className="editorial-container">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
            <div>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                Authenticated Administrator
              </span>
              <h1 className="mt-1 font-display text-3xl font-bold text-ink">Academy Control Desk</h1>
              <p className="mt-1 font-mono text-xs text-body">{adminUser.email}</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => api.exportFeedbackCsv().catch((e) => showNotice(e.message))}
                className="touch-target inline-flex items-center gap-2 rounded-lg border border-line bg-white px-4 font-mono text-xs font-medium text-ink shadow-sm hover:border-accent"
              >
                <Download className="h-4 w-4 text-accent" /> Export CSV
              </button>
              <button
                type="button"
                onClick={() => {
                  setStoredToken(null);
                  setAdminUser(null);
                }}
                className="touch-target inline-flex items-center gap-2 rounded-lg border border-line bg-white px-4 font-mono text-xs text-body hover:border-red-300 hover:text-red-600"
              >
                <LogOut className="h-4 w-4" /> Sign Out
              </button>
            </div>
          </div>

          {notice && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 rounded-lg border border-blue-200 bg-accentSoft px-4 py-2.5 font-mono text-xs font-medium text-accent"
            >
              {notice}
            </motion.div>
          )}

          {overview && (
            <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-5">
              {[
                { label: 'Total Feedback', value: overview.feedback_total },
                { label: 'Avg Rating', value: overview.avg_rating || '—' },
                { label: 'Published Stories', value: overview.published_count },
                { label: 'Enquiries', value: overview.enquiries_total },
                { label: 'Internships', value: overview.internships_total },
              ].map((kpi) => (
                <div key={kpi.label} className="rounded-xl border border-line bg-white p-5 shadow-soft">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-body">{kpi.label}</div>
                  <div className="mt-2 font-display text-3xl font-bold tabular-nums text-ink">{kpi.value}</div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 flex gap-2 overflow-x-auto border-b border-line pb-3 no-scrollbar">
            {(
              [
                { id: 'feedback', label: 'Feedback' },
                { id: 'enquiries', label: 'Enquiries' },
                { id: 'internships', label: 'Internships' },
                { id: 'settings', label: 'Courses & Stats' },
              ] as const
            ).map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`relative min-h-[42px] shrink-0 rounded-full px-5 font-mono text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                    active ? 'text-white' : 'text-body hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="admin-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-accent"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          {tab === 'feedback' && (
            <div className="mt-6">
              <div className="mb-5 flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-body" />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search student name, email, or trainer..."
                    className="min-h-[44px] w-full rounded-lg border border-line bg-white pl-10 pr-4 text-sm text-ink focus:border-accent focus:outline-none"
                  />
                </div>
                <select
                  value={domainFilter}
                  onChange={(e) => setDomainFilter(e.target.value)}
                  className="min-h-[44px] rounded-lg border border-line bg-white px-4 text-sm text-ink focus:border-accent focus:outline-none"
                >
                  <option value="">All Domains</option>
                  {INTERNSHIP_DOMAINS.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              {loadingData ? (
                <div className="py-12 text-center"><Loader2 className="mx-auto h-5 w-5 animate-spin text-accent" /></div>
              ) : feedback.length === 0 ? (
                <div className="rounded-xl border border-line bg-white p-10 text-center text-sm text-body">
                  No student feedback matches the current filter.
                </div>
              ) : (
                <div className="space-y-4">
                  {feedback.map((row) => (
                    <div key={row.id} className="rounded-xl border border-line bg-white p-6 shadow-soft">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="font-display text-lg font-bold text-ink">{row.student_name}</h3>
                            <span className="rounded-full bg-accentSoft px-2.5 py-0.5 font-mono text-[10px] font-medium text-accent">
                              {row.internship_domain}
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-ink">
                              <Star className="h-3.5 w-3.5 fill-accent text-accent" /> {row.overall_rating}/5
                            </span>
                          </div>
                          <div className="mt-1 font-mono text-[11px] text-body">
                            {row.email} · Trainer: {row.trainer_name} · Recommend: <span className="uppercase text-ink">{row.would_recommend}</span>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={async () => {
                              await api.updateFeedback(row.id, { reviewed: !row.reviewed });
                              loadAll();
                              showNotice('Review status updated.');
                            }}
                            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 font-mono text-[10px] font-medium uppercase ${
                              row.reviewed ? 'border-blue-200 bg-accentSoft text-accent' : 'border-line text-body hover:border-ink'
                            }`}
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {row.reviewed ? 'Reviewed' : 'Mark Reviewed'}
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              await api.updateFeedback(row.id, { published: !row.published });
                              loadAll();
                              showNotice(row.published ? 'Removed from homepage.' : 'Published to homepage.');
                            }}
                            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 font-mono text-[10px] font-medium uppercase ${
                              row.published ? 'border-accent bg-accent text-white' : 'border-line text-body hover:border-ink'
                            }`}
                          >
                            {row.published ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                            {row.published ? 'Published' : 'Publish'}
                          </button>
                          <button
                            type="button"
                            aria-label="Delete feedback"
                            onClick={async () => {
                              await api.deleteFeedback(row.id);
                              loadAll();
                              showNotice('Feedback deleted.');
                            }}
                            className="inline-flex min-h-[38px] items-center rounded-lg border border-line px-2.5 text-body hover:border-red-300 hover:text-red-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                      <div className="mt-4 grid grid-cols-1 gap-4 border-t border-line pt-4 text-sm text-ink md:grid-cols-3">
                        <div><div className="mb-1 font-mono text-[10px] uppercase text-body">Learning</div>{row.learning_experience}</div>
                        <div><div className="mb-1 font-mono text-[10px] uppercase text-body">Trainer Support</div>{row.trainer_support}</div>
                        <div><div className="mb-1 font-mono text-[10px] uppercase text-body">Projects</div>{row.project_experience}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'enquiries' && (
            <div className="mt-6 space-y-3">
              {enquiries.length === 0 ? (
                <div className="rounded-xl border border-line bg-white p-10 text-center text-sm text-body">No contact enquiries yet.</div>
              ) : (
                enquiries.map((e) => (
                  <div key={e.id} className="flex flex-col justify-between gap-4 rounded-xl border border-line bg-white p-5 shadow-soft sm:flex-row sm:items-center">
                    <div>
                      <div className="font-display text-lg font-bold text-ink">
                        {e.name} <span className="font-mono text-xs font-normal text-accent">· {e.program}</span>
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] text-body">{e.email} · {e.phone}</div>
                      <p className="mt-2 text-sm text-ink">{e.message}</p>
                    </div>
                    <select
                      value={e.status}
                      onChange={async (ev) => {
                        await api.updateEnquiryStatus(e.id, ev.target.value as EnquiryRecord['status']);
                        loadAll();
                        showNotice('Enquiry status updated.');
                      }}
                      className="min-h-[42px] shrink-0 rounded-lg border border-line bg-surfaceAlt px-3 font-mono text-xs uppercase text-ink"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="enrolled">Enrolled</option>
                      <option value="closed">Closed</option>
                    </select>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'internships' && (
            <div className="mt-6 space-y-3">
              {internships.length === 0 ? (
                <div className="rounded-xl border border-line bg-white p-10 text-center text-sm text-body">No internship applications yet.</div>
              ) : (
                internships.map((app) => (
                  <div key={app.id} className="flex flex-col justify-between gap-4 rounded-xl border border-line bg-white p-5 shadow-soft sm:flex-row sm:items-start">
                    <div>
                      <div className="font-display text-lg font-bold text-ink">
                        {app.name} <span className="font-mono text-xs font-normal text-accent">· {app.domain}</span>
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] text-body">{app.email} · {app.phone} · {app.education}</div>
                      <p className="mt-2 text-sm text-ink">{app.motivation}</p>
                    </div>
                    <select
                      value={app.status}
                      onChange={async (ev) => {
                        await api.updateInternshipStatus(app.id, ev.target.value as InternshipApplicationRecord['status']);
                        loadAll();
                        showNotice('Application status updated.');
                      }}
                      className="min-h-[42px] shrink-0 rounded-lg border border-line bg-surfaceAlt px-3 font-mono text-xs uppercase text-ink"
                    >
                      <option value="submitted">Submitted</option>
                      <option value="shortlisted">Shortlisted</option>
                      <option value="accepted">Accepted</option>
                      <option value="completed">Completed</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'settings' && (
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-line bg-white p-6 shadow-soft">
                <h2 className="font-display text-xl font-bold text-ink">Editable Academy Statistics</h2>
                <div className="mt-5 space-y-4">
                  {stats.map((s) => (
                    <div key={s.key} className="border-t border-line pt-4">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="font-mono text-xs font-medium text-ink">{s.label}</span>
                        <label className="inline-flex items-center gap-1.5 font-mono text-[10px] text-body">
                          <input
                            type="checkbox"
                            checked={!s.is_placeholder}
                            onChange={async (ev) => {
                              await api.updateStat(s.key, { is_placeholder: !ev.target.checked });
                              loadAll();
                              showNotice('Stat verification flag saved.');
                            }}
                          />
                          Verified
                        </label>
                      </div>
                      <input
                        type="number"
                        defaultValue={s.value}
                        onBlur={async (ev) => {
                          const v = Number(ev.target.value);
                          if (Number.isFinite(v) && v >= 0 && v !== s.value) {
                            await api.updateStat(s.key, { value: Math.round(v), is_placeholder: false });
                            loadAll();
                            showNotice(`Updated ${s.label}.`);
                          }
                        }}
                        className="min-h-[42px] w-full rounded-lg border border-line bg-surfaceAlt px-3 text-sm text-ink focus:border-accent focus:bg-white focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-line bg-white p-6 shadow-soft">
                <h2 className="font-display text-xl font-bold text-ink">Editable Course Durations</h2>
                <div className="mt-5 space-y-4">
                  {courses.map((c) => (
                    <div key={c.slug} className="grid grid-cols-1 gap-2 border-t border-line pt-4 sm:grid-cols-2 sm:items-center">
                      <div className="font-display text-sm font-semibold text-ink">{c.title}</div>
                      <input
                        type="text"
                        defaultValue={c.duration}
                        onBlur={async (ev) => {
                          if (ev.target.value.trim() && ev.target.value !== c.duration) {
                            await api.updateCourse(c.slug, { duration: ev.target.value.trim() });
                            loadAll();
                            showNotice(`Updated ${c.title} duration.`);
                          }
                        }}
                        className="min-h-[40px] rounded-lg border border-line bg-surfaceAlt px-3 font-mono text-xs text-ink focus:border-accent focus:bg-white focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}

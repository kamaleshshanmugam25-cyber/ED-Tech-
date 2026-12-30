import type {
  AcademyStat,
  AdminOverview,
  ApiCourse,
  EnquiryRecord,
  FeedbackRecord,
  InternshipApplicationRecord,
  PublicTestimonial,
} from '../types';

<<<<<<< HEAD
const TOKEN_KEY = 'Ed-Tech_admin_token';
=======
const TOKEN_KEY = 'vdrat_admin_token';
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69

export function getStoredToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token: string | null) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore storage errors
  }
}

async function request<T>(path: string, options: RequestInit = {}, auth = false): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };
  if (auth) {
    const token = getStoredToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(path, { ...options, headers });
  if (!res.ok) {
    let detail = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      detail = data.detail || data.message || detail;
    } catch {
      // ignore json parse failure
    }
    throw new Error(detail);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export const api = {
  getCourses: () => request<ApiCourse[]>('/api/courses'),
  getStats: () => request<AcademyStat[]>('/api/stats'),
  getPublicTestimonials: () => request<PublicTestimonial[]>('/api/testimonials/public'),

  submitFeedback: (payload: {
    student_name: string;
    email: string;
    internship_domain: string;
    trainer_name: string;
    overall_rating: number;
    learning_experience: string;
    trainer_support: string;
    project_experience: string;
    suggestions: string;
    would_recommend: 'yes' | 'no' | 'maybe';
  }) => request<{ id: number; message: string }>('/api/feedback', { method: 'POST', body: JSON.stringify(payload) }),

  submitEnquiry: (payload: {
    name: string;
    email: string;
    phone: string;
    program: string;
    message: string;
  }) => request<{ id: number; message: string }>('/api/enquiries', { method: 'POST', body: JSON.stringify(payload) }),

  applyInternship: (payload: {
    name: string;
    email: string;
    phone: string;
    domain: string;
    education: string;
    portfolio_url: string;
    motivation: string;
  }) => request<{ id: number; message: string }>('/api/internships/apply', { method: 'POST', body: JSON.stringify(payload) }),

  login: (email: string, password: string) =>
    request<{ access_token: string; admin: { email: string; name: string } }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  me: () => request<{ email: string; name: string; role: string }>('/api/auth/me', {}, true),
  getOverview: () => request<AdminOverview>('/api/admin/overview', {}, true),

  listFeedback: (params: { search?: string; domain?: string; reviewed?: string } = {}) => {
    const qs = new URLSearchParams();
    if (params.search) qs.set('search', params.search);
    if (params.domain) qs.set('domain', params.domain);
    if (params.reviewed) qs.set('reviewed', params.reviewed);
    const q = qs.toString() ? `?${qs.toString()}` : '';
    return request<FeedbackRecord[]>(`/api/admin/feedback${q}`, {}, true);
  },

  updateFeedback: (id: number, patch: { reviewed?: boolean; published?: boolean; admin_notes?: string }) =>
    request<FeedbackRecord>(`/api/admin/feedback/${id}`, { method: 'PATCH', body: JSON.stringify(patch) }, true),

  deleteFeedback: (id: number) =>
    request<void>(`/api/admin/feedback/${id}`, { method: 'DELETE' }, true),

  exportFeedbackCsv: async () => {
    const token = getStoredToken();
    const res = await fetch('/api/admin/feedback/export', {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (!res.ok) throw new Error('Unable to export CSV. Please check your admin session.');
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
<<<<<<< HEAD
    a.download = 'Ed-Tech-student-feedback.csv';
=======
    a.download = 'vdrat-student-feedback.csv';
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  },

  listEnquiries: () => request<EnquiryRecord[]>('/api/admin/enquiries', {}, true),
  updateEnquiryStatus: (id: number, status: EnquiryRecord['status']) =>
    request<EnquiryRecord>(`/api/admin/enquiries/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }, true),

  listInternships: () => request<InternshipApplicationRecord[]>('/api/admin/internships', {}, true),
  updateInternshipStatus: (id: number, status: InternshipApplicationRecord['status']) =>
    request<InternshipApplicationRecord>(`/api/admin/internships/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }, true),

  updateCourse: (slug: string, patch: { duration?: string; level?: string; is_featured?: boolean }) =>
    request<ApiCourse>(`/api/admin/courses/${slug}`, { method: 'PATCH', body: JSON.stringify(patch) }, true),

  updateStat: (key: string, patch: Partial<AcademyStat>) =>
    request<AcademyStat>(`/api/admin/stats/${key}`, { method: 'PATCH', body: JSON.stringify(patch) }, true),
};

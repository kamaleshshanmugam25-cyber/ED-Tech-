export interface ApiCourse {
  slug: string;
  title: string;
  category: string;
  duration: string;
  level: string;
  is_featured: boolean;
  updated_at?: string;
}

export interface CourseContent extends ApiCourse {
  index: string;
  tagline: string;
  description: string;
  skills: string[];
  outcomes: string[];
  modules: { week: string; title: string; summary: string }[];
  visualType: 'photo-ai' | 'photo-hero' | 'photo-workshop' | 'plate-python' | 'plate-fullstack' | 'plate-data' | 'plate-frontend' | 'plate-backend';
  accent: 'cobalt' | 'vermilion' | 'ivory';
  codeSnippet?: string[];
  spanClass: string;
}

export interface AcademyStat {
  key: string;
  label: string;
  value: number;
  suffix: string;
  is_placeholder: boolean;
  note: string;
  updated_at?: string;
}

export interface PublicTestimonial {
  id: number;
  student_name: string;
  internship_domain: string;
  overall_rating: number;
  learning_experience: string;
  project_experience: string;
  created_at: string;
}

export interface FeedbackRecord {
  id: number;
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
  reviewed: boolean;
  published: boolean;
  admin_notes: string;
  created_at: string;
}

export interface EnquiryRecord {
  id: number;
  name: string;
  email: string;
  phone: string;
  program: string;
  message: string;
  status: 'new' | 'contacted' | 'enrolled' | 'closed';
  created_at: string;
}

export interface InternshipApplicationRecord {
  id: number;
  name: string;
  email: string;
  phone: string;
  domain: string;
  education: string;
  portfolio_url: string;
  motivation: string;
  status: 'submitted' | 'shortlisted' | 'accepted' | 'completed' | 'archived';
  created_at: string;
}

export interface AdminOverview {
  feedback_total: number;
  avg_rating: number;
  reviewed_count: number;
  published_count: number;
  enquiries_total: number;
  internships_total: number;
}

import { useEffect, useState } from 'react';
import type { AcademyStat, ApiCourse, PublicTestimonial } from '../types';
import { DEFAULT_STATS } from '../data/content';
import { api } from '../services/api';
import { HeroSection } from '../components/hero/HeroSection';
import { AboutSection } from '../components/about/AboutSection';
import { StatsSection } from '../components/about/StatsSection';
import { CoursesSection } from '../components/courses/CoursesSection';
import { InternshipSection } from '../components/internships/InternshipSection';
import { ProjectsSection } from '../components/projects/ProjectsSection';
import { LearningSection } from '../components/about/LearningSection';
import { TestimonialsSection } from '../components/testimonials/TestimonialsSection';
import { PlacementsWhySection } from '../components/placements/PlacementsWhySection';
import { FaqSection } from '../components/faq/FaqSection';
import { ContactSection } from '../components/contact/ContactSection';
import { Footer } from '../components/footer/Footer';

interface HomePageProps {
  ready: boolean;
}

export function HomePage({ ready }: HomePageProps) {
  const [apiCourses, setApiCourses] = useState<ApiCourse[]>([]);
  const [stats, setStats] = useState<AcademyStat[]>(DEFAULT_STATS);
  const [testimonials, setTestimonials] = useState<PublicTestimonial[]>([]);

  useEffect(() => {
    let mounted = true;
    Promise.allSettled([
      api.getCourses(),
      api.getStats(),
      api.getPublicTestimonials(),
    ]).then(([coursesRes, statsRes, testRes]) => {
      if (!mounted) return;
      if (coursesRes.status === 'fulfilled' && coursesRes.value.length > 0) {
        setApiCourses(coursesRes.value);
      }
      if (statsRes.status === 'fulfilled' && statsRes.value.length > 0) {
        setStats(statsRes.value);
      }
      if (testRes.status === 'fulfilled') {
        setTestimonials(testRes.value);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <main>
      <HeroSection ready={ready} />
      <AboutSection />
      <StatsSection stats={stats} />
      <CoursesSection apiCourses={apiCourses} />
      <InternshipSection />
      <ProjectsSection />
      <LearningSection />
      <TestimonialsSection testimonials={testimonials} />
      <PlacementsWhySection />
      <FaqSection />
      <ContactSection />
      <Footer />
    </main>
  );
}

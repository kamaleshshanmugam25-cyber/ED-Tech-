import { useEffect, useState } from 'react';
import type { AcademyStat, ApiCourse, PublicTestimonial } from '../types';
import { DEFAULT_STATS } from '../data/content';
import { api } from '../services/api';
<<<<<<< HEAD
import { PageTransition } from '../components/common/PageTransition';
import { HeroSection } from '../components/hero/HeroSection';
import { TechPlaygroundSection } from '../components/playground/TechPlaygroundSection';
import { AboutSection } from '../components/about/AboutSection';
import { ScrollTrigger } from '../animations/gsapConfig';
import { StatsSection } from '../components/about/StatsSection';
import { ComparisonSection } from '../components/about/ComparisonSection';
=======
import { HeroSection } from '../components/hero/HeroSection';
import { AboutSection } from '../components/about/AboutSection';
import { StatsSection } from '../components/about/StatsSection';
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
import { CoursesSection } from '../components/courses/CoursesSection';
import { InternshipSection } from '../components/internships/InternshipSection';
import { ProjectsSection } from '../components/projects/ProjectsSection';
import { LearningSection } from '../components/about/LearningSection';
import { TestimonialsSection } from '../components/testimonials/TestimonialsSection';
import { PlacementsWhySection } from '../components/placements/PlacementsWhySection';
import { FaqSection } from '../components/faq/FaqSection';
import { ContactSection } from '../components/contact/ContactSection';
<<<<<<< HEAD
import { MosaicCounterSection } from '../components/about/MosaicCounterSection';
=======
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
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
<<<<<<< HEAD
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);

    return () => {
      mounted = false;
      window.clearTimeout(timer);
=======
    return () => {
      mounted = false;
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
    };
  }, []);

  return (
<<<<<<< HEAD
    <PageTransition>
      <main>
        <HeroSection ready={ready} />
        <MosaicCounterSection />
        <TechPlaygroundSection />
        <AboutSection />
        <StatsSection stats={stats} />
        <ComparisonSection />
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
    </PageTransition>
=======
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
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
  );
}

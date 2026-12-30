import { useCallback, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
<<<<<<< HEAD
import { AnimatePresence, MotionConfig } from 'framer-motion';
=======
import { MotionConfig } from 'framer-motion';
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
import { Navbar } from './components/navigation/Navbar';
import { CustomCursor } from './components/common/CustomCursor';
import { ScrollProgress } from './components/common/ScrollProgress';
import { SplashScreen } from './components/common/SplashScreen';
import { useLenis } from './hooks/useLenis';
import { HomePage } from './pages/HomePage';
import { CoursesPage } from './pages/CoursesPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { FeedbackPage } from './pages/FeedbackPage';
import { AdminPage } from './pages/AdminPage';

function AppShell() {
  const location = useLocation();
  const [splashDone, setSplashDone] = useState(false);

<<<<<<< HEAD
=======
  // Enable Lenis smooth scroll on public pages (disable on Admin tables)
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
  useLenis(!location.pathname.startsWith('/admin'));

  const handleSplashComplete = useCallback(() => {
    setSplashDone(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
<<<<<<< HEAD
      <div className="relative min-h-screen bg-surface text-ink">
=======
      <div className="relative min-h-screen bg-obsidian text-ivory">
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
        <SplashScreen onComplete={handleSplashComplete} />
        <ScrollProgress />
        <CustomCursor />
        <Navbar />
<<<<<<< HEAD
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage ready={splashDone} />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/courses/:slug" element={<CourseDetailPage />} />
            <Route path="/feedback" element={<FeedbackPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </AnimatePresence>
=======
        <Routes>
          <Route path="/" element={<HomePage ready={splashDone} />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/:slug" element={<CourseDetailPage />} />
          <Route path="/feedback" element={<FeedbackPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

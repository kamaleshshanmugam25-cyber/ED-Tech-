import { useCallback, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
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

  // Enable Lenis smooth scroll on public pages (disable on Admin tables)
  useLenis(!location.pathname.startsWith('/admin'));

  const handleSplashComplete = useCallback(() => {
    setSplashDone(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-obsidian text-ivory">
        <SplashScreen onComplete={handleSplashComplete} />
        <ScrollProgress />
        <CustomCursor />
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage ready={splashDone} />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/:slug" element={<CourseDetailPage />} />
          <Route path="/feedback" element={<FeedbackPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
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

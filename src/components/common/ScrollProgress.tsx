import { useEffect, useState } from 'react';

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setProgress(pct);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[80] h-[2px] bg-transparent"
    >
      <div
<<<<<<< HEAD
        className="h-full bg-accent transition-[width] duration-75 ease-out"
=======
        className="h-full bg-gradient-to-r from-cobalt via-cobalt to-vermilion transition-[width] duration-75 ease-out"
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

<<<<<<< HEAD
import { useEffect, useRef, useState } from 'react';
=======
import { useEffect, useState } from 'react';
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
import { AnimatePresence, motion } from 'framer-motion';
import { prefersReducedMotion } from '../../animations/gsapConfig';

interface SplashScreenProps {
  onComplete: () => void;
}

<<<<<<< HEAD
export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const completedRef = useRef(false);

  useEffect(() => {
    const finish = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      setVisible(false);
      onComplete();
    };

    if (prefersReducedMotion()) {
      finish();
      return;
    }

    const duration = 2600;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 2.2);
      setProgress(eased * 100);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(finish, 450);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
=======
const SPLASH_KEY = 'vdrat_splash_seen';

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const alreadySeen = (() => {
      try {
        return sessionStorage.getItem(SPLASH_KEY) === '1';
      } catch {
        return false;
      }
    })();

    if (alreadySeen || prefersReducedMotion()) {
      onComplete();
      return;
    }

    setVisible(true);
    let current = 0;
    const interval = window.setInterval(() => {
      current = Math.min(100, current + Math.floor(Math.random() * 14) + 8);
      setProgress(current);
      if (current >= 100) {
        window.clearInterval(interval);
        try {
          sessionStorage.setItem(SPLASH_KEY, '1');
        } catch {
          // ignore
        }
        window.setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 260);
      }
    }, 65);

    return () => window.clearInterval(interval);
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
<<<<<<< HEAD
          initial={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            opacity: 0,
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white text-[#171717]"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            {/* Clean minimal editorial wordmark */}
            <div className="flex items-baseline gap-1 font-display text-4xl font-semibold tracking-[0.14em] text-[#171717] sm:text-5xl">
              <span>Ed-Tech</span>
              <span className="inline-block h-2 w-2 rounded-full bg-[#2563EB]" />
            </div>

            <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.38em] text-[#71717A]">
              Academy
            </span>

            {/* Single whisper-thin hairline progress bar */}
            <div className="mt-8 h-[1.5px] w-36 overflow-hidden rounded-full bg-[#E5E7EB]">
              <div
                className="h-full rounded-full bg-[#2563EB]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </motion.div>
=======
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-obsidian px-6 py-8 text-ivory sm:px-12 sm:py-10"
        >
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-mutedDark">
            <span>VDRAT Academy</span>
            <span>Edition 2026</span>
          </div>

          <div className="my-auto flex flex-col items-start">
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-4"
            >
              <svg width="44" height="44" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <rect width="32" height="32" rx="6" className="fill-ivory" />
                <motion.path
                  d="M7.5 9.5L13.5 22.5L19.5 9.5"
                  stroke="#1D5BFF"
                  strokeWidth="2.8"
                  strokeDasharray="36"
                  initial={{ strokeDashoffset: 36 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                />
                <motion.path
                  d="M19.5 22.5H24.5"
                  stroke="#FF5A1F"
                  strokeWidth="2.8"
                  strokeDasharray="10"
                  initial={{ strokeDashoffset: 10 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 0.35, delay: 0.4, ease: 'easeOut' }}
                />
              </svg>
              <span className="font-syne text-3xl font-bold tracking-[0.1em] sm:text-5xl">
                VDRAT
              </span>
            </motion.div>
            <motion.p
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-md font-display text-lg text-mutedDark sm:text-xl"
            >
              Building Tomorrow&apos;s Technology Leaders.
            </motion.p>
          </div>

          <div>
            <div className="mb-3 flex items-end justify-between font-mono text-xs uppercase tracking-[0.18em] text-mutedDark">
              <span>Initializing experience</span>
              <span className="text-ivory tabular-nums">{String(progress).padStart(3, '0')}%</span>
            </div>
            <div className="h-[2px] w-full overflow-hidden bg-slateLine">
              <div
                className="h-full bg-cobalt transition-[width] duration-100 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
        </motion.div>
      )}
    </AnimatePresence>
  );
}

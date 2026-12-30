import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { prefersReducedMotion } from '../../animations/gsapConfig';

interface SplashScreenProps {
  onComplete: () => void;
}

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
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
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
        </motion.div>
      )}
    </AnimatePresence>
  );
}

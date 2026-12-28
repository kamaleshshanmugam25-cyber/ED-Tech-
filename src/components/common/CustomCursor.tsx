import { useEffect, useRef, useState } from 'react';
import { isDesktopPointer, prefersReducedMotion } from '../../animations/gsapConfig';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState('');
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (!isDesktopPointer() || prefersReducedMotion()) return;
    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const labelled = target.closest<HTMLElement>('[data-cursor-label]');
      if (labelled) {
        setLabel(labelled.dataset.cursorLabel || '');
        setHovering(true);
        return;
      }
      if (target.closest('a, button, [role="button"]')) {
        setLabel('');
        setHovering(true);
      } else {
        setLabel('');
        setHovering(false);
      }
    };

    const onLeave = () => {
      mouseX = -100;
      mouseY = -100;
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeave);
      document.body.classList.remove('has-custom-cursor');
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 rounded-full bg-vermilion transition-opacity duration-200 ${
          label ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[9998] flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-300 ease-editorial ${
          label
            ? 'h-20 w-20 border-cobalt bg-cobalt text-white'
            : hovering
            ? 'h-12 w-12 border-ivory/70 bg-ivory/10'
            : 'h-8 w-8 border-ivory/40 bg-transparent'
        }`}
      >
        {label && (
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em]">
            {label}
          </span>
        )}
      </div>
    </>
  );
}

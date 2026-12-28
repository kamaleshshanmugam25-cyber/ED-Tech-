import { EASE_EDITORIAL, gsap, prefersReducedMotion } from './gsapConfig';

/**
 * Sets up reusable clip-path reveals, word-level reveals, staggered cards,
 * and subtle parallax within a scoped container element.
 * Always wraps in gsap.context() for leak-free cleanup.
 */
export function initSectionAnimations(scope: HTMLElement | null) {
  if (!scope || prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    // 1. Clip-path image reveals
    gsap.utils.toArray<HTMLElement>('[data-reveal="clip"]').forEach((el) => {
      gsap.fromTo(
        el,
        { clipPath: 'inset(12% 0% 0% 0%)', scale: 1.06 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          duration: 1.1,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      );
    });

    // 2. Fade-up reveals
    gsap.utils.toArray<HTMLElement>('[data-reveal="up"]').forEach((el) => {
      const delay = Number(el.dataset.delay ?? 0);
      gsap.fromTo(
        el,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          delay,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      );
    });

    // 3. Stagger groups
    gsap.utils.toArray<HTMLElement>('[data-stagger-group]').forEach((group) => {
      const items = group.querySelectorAll<HTMLElement>('[data-stagger-item]');
      if (!items.length) return;
      gsap.fromTo(
        items,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.08,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: group,
            start: 'top 84%',
            once: true,
          },
        }
      );
    });

    // 4. Word-by-word reveals
    gsap.utils.toArray<HTMLElement>('[data-split-words]').forEach((el) => {
      const words = el.querySelectorAll<HTMLElement>('.js-word');
      if (!words.length) return;
      gsap.fromTo(
        words,
        { yPercent: 112, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.045,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      );
    });

    // 5. Subtle vertical parallax (desktop only for zero mobile jank)
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const speed = Number(el.dataset.parallax ?? -36);
        gsap.fromTo(
          el,
          { y: -speed },
          {
            y: speed,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      });
    });
  }, scope);

  return () => ctx.revert();
}

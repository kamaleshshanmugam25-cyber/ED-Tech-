import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const EASE_EDITORIAL = 'power4.out';
export const EASE_SMOOTH = 'power3.out';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isDesktopPointer(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(min-width: 1024px)').matches &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches
  );
}

export { gsap, ScrollTrigger };

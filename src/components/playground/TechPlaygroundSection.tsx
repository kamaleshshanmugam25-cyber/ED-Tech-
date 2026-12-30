import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, X } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';
import heroStudio from '../../assets/hero-studio.jpg';

// Optional: set a real MP4 or YouTube embed URL here when your academy video is ready.
const SHOWREEL_VIDEO_URL = '';

export function TechPlaygroundSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!sectionRef.current || !videoWrapRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Smooth zoom-in from bottom into centered full prominence as user scrolls
      gsap.fromTo(
        videoWrapRef.current,
        {
          y: 120,
          scale: 0.72,
          opacity: 0.65,
        },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            end: 'center center',
            scrub: 0.9,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    document.body.style.overflow = modalOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [modalOpen]);

  return (
    <section
      id="playground"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-line bg-white py-32 text-ink sm:py-40 lg:py-48"
    >
      <div className="hairline-grid-light pointer-events-none absolute inset-0" />

      <div className="editorial-container relative">
        {/* Centered Header */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#171717] shadow-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-[#171717]" />
            Inside Ed-Tech Academy
          </span>
          <h2 className="mt-7 font-display text-[clamp(2.4rem,5.6vw,4.6rem)] font-medium leading-[1.04] tracking-[-0.04em]">
            <span className="block text-[#9CA3AF]">Touch the Code</span>
            <span className="block text-[#171717]">
              Before You <span className="text-accent">Enrol.</span>
            </span>
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-body sm:text-base">
            Press play to step inside our mentor-led studio, live coding labs, and project-first
            learning experience.
          </p>
        </div>

        {/* Centered Video Container — zooms in from bottom on scroll, cursor transforms into Play button */}
        <div
          ref={videoWrapRef}
          className="mx-auto mt-16 max-w-[1060px] origin-bottom will-change-transform sm:mt-20"
        >
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            data-cursor-label="PLAY"
            aria-label="Play Ed-Tech Academy showcase video"
            className="group relative block w-full overflow-hidden rounded-[24px] border border-line bg-charcoalBg p-2 text-left shadow-[0_28px_70px_-24px_rgba(15,23,42,0.22)] transition-shadow duration-500 hover:shadow-[0_34px_85px_-24px_rgba(37,99,235,0.28)] sm:rounded-[30px] sm:p-2.5"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[18px] sm:rounded-[22px]">
              <img
                src={heroStudio}
                alt="Inside Ed-Tech Academy studio — press play to watch the experience"
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />

              {/* Center Play Button (always visible on mobile/touch, subtly fades when desktop custom Play cursor takes over) */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-white/95 text-[#171717] shadow-2xl transition-all duration-300 group-hover:scale-105 group-hover:bg-accent group-hover:text-white lg:group-hover:opacity-0">
                  <Play className="ml-1 h-8 w-8 fill-current" />
                </span>
              </div>

              {/* Minimal bottom caption strip */}
              <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-end justify-between gap-3 text-white sm:inset-x-8 sm:bottom-7">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-200">
                    Academy Showreel
                  </span>
                  <div className="mt-1 font-display text-lg font-bold sm:text-2xl">
                    See How Learning Happens Inside Our Studio
                  </div>
                </div>
                <span className="rounded-full border border-white/25 bg-black/50 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white backdrop-blur-md">
                  Watch Video
                </span>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Video Player Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Ed-Tech Academy Video"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-charcoalBg shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close video"
                className="touch-target absolute right-4 top-4 z-10 inline-flex items-center justify-center rounded-full bg-white/95 text-[#171717] shadow-md hover:bg-accent hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              {SHOWREEL_VIDEO_URL ? (
                <div className="aspect-[16/9] w-full bg-black">
                  <video
                    src={SHOWREEL_VIDEO_URL}
                    controls
                    autoPlay
                    playsInline
                    className="h-full w-full"
                  />
                </div>
              ) : (
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={heroStudio}
                    alt="Ed-Tech Academy showreel preview"
                    className="h-full w-full object-cover opacity-50"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/45 px-6 text-center text-white">
                    <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-accent text-white shadow-lg">
                      <Play className="ml-0.5 h-7 w-7 fill-white" />
                    </span>
                    <h3 className="mt-5 font-display text-2xl font-bold sm:text-3xl">
                      Video Slot Ready
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-zinc-300">
                      Add your official MP4 link in <code className="font-mono text-blue-300">SHOWREEL_VIDEO_URL</code> inside{' '}
                      <code className="font-mono text-blue-300">TechPlaygroundSection.tsx</code> to play your academy film here.
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

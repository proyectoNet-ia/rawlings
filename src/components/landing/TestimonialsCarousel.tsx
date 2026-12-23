import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { FadeInSection } from './FadeInSection';

const SLIDE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function TestimonialsCarousel() {
  const { content } = useSiteContent();
  const items = content.testimonials.filter((item) => item.enabled);

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const safeIndex = items.length > 0 ? activeIndex % items.length : 0;

  const goTo = useCallback(
    (nextIndex: number, dir: number) => {
      if (items.length <= 1) return;
      const wrapped = (nextIndex + items.length) % items.length;
      setDirection(dir);
      setActiveIndex(wrapped);
    },
    [items.length]
  );

  const handlePrev = useCallback(() => {
    goTo(safeIndex - 1, -1);
  }, [goTo, safeIndex]);

  const handleNext = useCallback(() => {
    goTo(safeIndex + 1, 1);
  }, [goTo, safeIndex]);

  useEffect(() => {
    if (items.length <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [items.length, isPaused]);

  if (items.length === 0) {
    return null;
  }

  const current = items[safeIndex];
  const clampedRating = Math.max(1, Math.min(5, Math.round(current.rating || 5)));

  return (
    <section
      id="testimonials"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          handlePrev();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          handleNext();
        }
      }}
      className="border-t border-slate-200 bg-surface py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <FadeInSection className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Heading, Controls & Compliance Note */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-600">
              {content.testimonialsSection.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
              {content.testimonialsSection.headline}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {content.testimonialsSection.subheadline}
            </p>

            {/* Carousel Controls */}
            {items.length > 1 && (
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-navy-900 transition hover:border-navy-900 hover:bg-navy-900 hover:text-white"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-navy-900 transition hover:border-navy-900 hover:bg-navy-900 hover:text-white"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>

                <span className="text-xs font-semibold tracking-wider text-slate-500">
                  {String(safeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                </span>

                <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose testimonial">
                  {items.map((item, idx) => {
                    const isActive = idx === safeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Show testimonial from ${item.clientName}`}
                        onClick={() => goTo(idx, idx > safeIndex ? 1 : -1)}
                        className={`h-2 rounded-full transition-all ${
                          isActive
                            ? 'w-7 bg-gold-500'
                            : 'w-2 bg-slate-300 hover:bg-slate-400'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            <p className="mt-6 text-xs leading-relaxed text-slate-500">
              {content.testimonialsSection.disclaimer}
            </p>
          </div>

          {/* Right Column: Animated Testimonial Card */}
          <div className="lg:col-span-7">
            <div className="legal-card-shadow relative overflow-hidden rounded-2xl border border-slate-200 bg-surface p-7 sm:p-10">
              <div
                className="pointer-events-none absolute right-7 top-6 text-gold-500/15"
                aria-hidden="true"
              >
                <Quote className="h-16 w-16" />
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.article
                  key={current.id}
                  initial={{ opacity: 0, x: direction * 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -24 }}
                  transition={{ duration: 0.35, ease: SLIDE_EASE }}
                  aria-live="polite"
                  className="relative z-10 flex min-h-[240px] flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div
                        className="flex items-center gap-1 text-gold-500"
                        aria-label={`${clampedRating} out of 5 stars`}
                      >
                        {Array.from({ length: clampedRating }).map((_, idx) => (
                          <Star key={idx} className="h-4 w-4 fill-gold-500 text-gold-500" />
                        ))}
                      </div>
                      <span className="inline-flex items-center rounded-full border border-gold-500/30 bg-gold-100 px-3 py-1 text-xs font-semibold text-navy-900">
                        {current.practiceArea}
                      </span>
                    </div>

                    <blockquote className="mt-6 font-serif text-xl font-medium leading-relaxed text-navy-900 sm:text-2xl">
                      &ldquo;{current.quote}&rdquo;
                    </blockquote>
                  </div>

                  <footer className="mt-8 flex items-center justify-between border-t border-slate-200 pt-5">
                    <div>
                      <p className="text-sm font-semibold text-navy-900">{current.clientName}</p>
                      <p className="text-xs text-slate-500">{current.location}</p>
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-600">
                      Verified Client Review
                    </span>
                  </footer>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ease } from "@/lib/tokens";

export type CarouselSlide = {
  src: string;
  alt: string;
};

export function Carousel({
  slides,
  autoPlayMs = 0,
}: {
  slides: CarouselSlide[];
  /** Optional autoplay interval in ms (e.g. 5000). Pauses on hover/focus and respects reduced motion. */
  autoPlayMs?: number;
}) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  const go = (next: number) => {
    const wrapped = (next + slides.length) % slides.length;
    setDirection(next > index ? 1 : -1);
    setIndex(wrapped);
  };

  useEffect(() => {
    if (!autoPlayMs || slides.length <= 1 || paused || reduced) return;
    const id = window.setInterval(() => {
      setDirection(1);
      setIndex((curr) => (curr + 1) % slides.length);
    }, autoPlayMs);
    return () => window.clearInterval(id);
  }, [autoPlayMs, slides.length, paused, reduced, index]);

  return (
    <div
      className="relative overflow-hidden rounded-md bg-surface"
      role="region"
      aria-roledescription="carousel"
      aria-label="Design screens"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden">
        <AnimatePresence initial={false} mode="wait" custom={direction}>
          <motion.div
            key={index}
            custom={direction}
            initial={reduced ? { opacity: 0 } : { opacity: 0, x: direction * 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, x: direction * -24 }}
            transition={{ duration: 0.28, ease: ease.out }}
            className="relative h-full w-full"
          >
            <Image
              src={slides[index].src}
              alt={slides[index].alt}
              fill
              sizes="(min-width: 1200px) 1080px, 100vw"
              className="object-contain"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous slide"
            className="absolute top-1/2 left-3 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-border-strong bg-white/90 text-heading shadow-pill transition-transform duration-(--duration-press) ease-(--ease-out) hover-fine:bg-white active:scale-[0.94]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next slide"
            className="absolute top-1/2 right-3 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-border-strong bg-white/90 text-heading shadow-pill transition-transform duration-(--duration-press) ease-(--ease-out) hover-fine:bg-white active:scale-[0.94]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Floating translucent dot pill overlaid at bottom-center to save vertical space */}
          <CarouselDots count={slides.length} activeIndex={index} onSelect={go} />
        </>
      )}
    </div>
  );
}

/** Shared floating translucent dot pagination pill overlaid at bottom-center of a media frame. */
export function CarouselDots({
  count,
  activeIndex,
  onSelect,
}: {
  count: number;
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  if (count <= 1) return null;
  return (
    <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-0.5 rounded-full bg-ink-900/28 px-2 py-1 backdrop-blur-md">
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onSelect(i)}
          aria-label={`Go to slide ${i + 1}`}
          aria-current={i === activeIndex ? "true" : undefined}
          className="group grid size-4 cursor-pointer place-items-center active:scale-[0.85]"
        >
          <span
            className={`size-2 rounded-full transition-[background-color,transform] duration-(--duration-fast) ease-(--ease-out) ${
              i === activeIndex
                ? "scale-105 bg-white"
                : "bg-white/45 group-hover:bg-white/75"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

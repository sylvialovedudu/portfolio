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
  framed = false,
  aspectClass = "aspect-[16/9]",
}: {
  slides: CarouselSlide[];
  /** Optional autoplay interval in ms (e.g. 5000). Pauses on hover/focus and respects reduced motion. */
  autoPlayMs?: number;
  /** Adds soft padded stage with outer arrows, bottom dot bar, and subtle 3D rotate motion. */
  framed?: boolean;
  /** Aspect ratio utility for the inner slide viewport (e.g. "aspect-[3/2]" or "aspect-[16/9]"). */
  aspectClass?: string;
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
      className={
        framed
          ? "relative overflow-hidden rounded-[20px] bg-surface px-12 pt-7 pb-12 md:px-16 md:pt-10 md:pb-14 lg:px-20 lg:pt-12 lg:pb-16"
          : "relative overflow-hidden rounded-md bg-surface"
      }
      role="region"
      aria-roledescription="carousel"
      aria-label="Design screens"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className={
          framed
            ? `relative ${aspectClass} w-full [perspective:1200px]`
            : `relative ${aspectClass} w-full overflow-hidden`
        }
      >
        <AnimatePresence initial={false} mode="wait" custom={direction}>
          <motion.div
            key={index}
            custom={direction}
            initial={
              reduced
                ? { opacity: 0 }
                : framed
                  ? { opacity: 0, x: direction * 36, rotateY: direction * 8, scale: 0.96 }
                  : { opacity: 0, x: direction * 24 }
            }
            animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
            exit={
              reduced
                ? { opacity: 0 }
                : framed
                  ? { opacity: 0, x: direction * -36, rotateY: direction * -8, scale: 0.96 }
                  : { opacity: 0, x: direction * -24 }
            }
            transition={{ duration: framed ? 0.38 : 0.28, ease: ease.out }}
            className={
              framed
                ? "relative h-full w-full overflow-hidden rounded-[12px] bg-white shadow-[0_12px_36px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.06] will-change-transform"
                : "relative h-full w-full"
            }
          >
            <Image
              src={slides[index].src}
              alt={slides[index].alt}
              fill
              sizes="(min-width: 1200px) 1080px, 100vw"
              className={framed ? "object-cover object-top" : "object-contain"}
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
            className={
              framed
                ? "absolute top-1/2 left-2.5 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-ink-900/20 text-white backdrop-blur-sm transition-[background-color,transform] duration-(--duration-press) ease-(--ease-out) hover-fine:bg-ink-900/35 active:scale-[0.94] md:left-4 md:size-10 lg:left-5"
                : "absolute top-1/2 left-3 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-border-strong bg-white/90 text-heading shadow-pill transition-transform duration-(--duration-press) ease-(--ease-out) hover-fine:bg-white active:scale-[0.94]"
            }
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next slide"
            className={
              framed
                ? "absolute top-1/2 right-2.5 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-ink-900/20 text-white backdrop-blur-sm transition-[background-color,transform] duration-(--duration-press) ease-(--ease-out) hover-fine:bg-ink-900/35 active:scale-[0.94] md:right-4 md:size-10 lg:right-5"
                : "absolute top-1/2 right-3 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-border-strong bg-white/90 text-heading shadow-pill transition-transform duration-(--duration-press) ease-(--ease-out) hover-fine:bg-white active:scale-[0.94]"
            }
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Floating translucent dot pill overlaid in bottom margin */}
          <CarouselDots
            count={slides.length}
            activeIndex={index}
            onSelect={go}
            className={framed ? "bottom-3.5 md:bottom-4 lg:bottom-5" : undefined}
          />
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
  className,
}: {
  count: number;
  activeIndex: number;
  onSelect: (index: number) => void;
  className?: string;
}) {
  if (count <= 1) return null;
  return (
    <div
      className={`absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-0.5 rounded-full bg-ink-900/24 px-2 py-1 backdrop-blur-md ${className ?? ""}`}
    >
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

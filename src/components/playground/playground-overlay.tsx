"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { PlaygroundItem } from "@/content/playground";
import { ArrowUpRightIcon, CloseIcon } from "@/components/ui/icons";
import { CarouselDots } from "@/components/ui/carousel";

export type OriginRect = {
  left: number;
  top: number;
  width: number;
  height: number;
};

/** Smooth ease-out-quintic curve matching dhrupad.site/#playground card-to-overlay morph */
const MORPH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function PlaygroundOverlay({
  item,
  originRect,
  onClose,
}: {
  item: PlaygroundItem | null;
  originRect: OriginRect | null;
  onClose: () => void;
}) {
  const reduced = useReducedMotion();
  const [imageIndex, setImageIndex] = useState(0);

  // Reset gallery index whenever a different project is opened
  useEffect(() => {
    setImageIndex(0);
  }, [item?.id]);

  // Keyboard navigation: Escape closes, Left/Right switches images
  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight" && item.images.length > 1) {
        setImageIndex((i) => (i + 1) % item.images.length);
      } else if (e.key === "ArrowLeft" && item.images.length > 1) {
        setImageIndex((i) => (i - 1 + item.images.length) % item.images.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [item, onClose]);

  const total = item?.images.length ?? 0;
  const activeImage = item ? item.images[Math.min(imageIndex, total - 1)] : null;

  // Compute initial/exit delta from the clicked card's screen rect to the centered overlay media frame
  let initialOffset = { x: 0, y: 18, scale: 0.94 };
  if (originRect && typeof window !== "undefined" && !reduced) {
    const targetW = Math.min(780, window.innerWidth - 40);
    const targetH = targetW * (10 / 16);
    const targetCenterX = window.innerWidth / 2;
    const targetCenterY = window.innerHeight / 2 - 58;
    const originCenterX = originRect.left + originRect.width / 2;
    const originCenterY = originRect.top + originRect.height / 2;
    initialOffset = {
      x: originCenterX - targetCenterX,
      y: originCenterY - targetCenterY,
      scale: Math.max(0.25, Math.min(0.95, originRect.width / targetW)),
    };
    void targetH;
  }

  const goPrev = () => {
    if (!item || total <= 1) return;
    setImageIndex((i) => (i - 1 + total) % total);
  };

  const goNext = () => {
    if (!item || total <= 1) return;
    setImageIndex((i) => (i + 1) % total);
  };

  return (
    <AnimatePresence>
      {item && activeImage && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="playground-overlay-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.26, ease: MORPH_EASE }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-white/96 p-5 backdrop-blur-md md:p-10"
        >
          {/* Top-right circular close button */}
          <motion.button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: reduced ? 0 : 0.22, ease: MORPH_EASE }}
            className="fixed top-5 right-5 z-20 grid size-11 cursor-pointer place-items-center rounded-full bg-surface text-heading transition-[background-color,transform] duration-(--duration-fast) ease-(--ease-out) hover:bg-border active:scale-[0.94] md:top-7 md:right-7"
          >
            <CloseIcon size={18} />
          </motion.button>

          {/* Centered content column */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="my-auto flex w-full max-w-[780px] flex-col gap-5"
          >
            {/* Morphing Media Frame — expands directly from the clicked card's screen rect */}
            <motion.div
              initial={
                reduced
                  ? { opacity: 0 }
                  : {
                      opacity: 0.7,
                      x: initialOffset.x,
                      y: initialOffset.y,
                      scale: initialOffset.scale,
                      borderRadius: 24,
                    }
              }
              animate={{
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                borderRadius: 20,
              }}
              exit={
                reduced
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      x: initialOffset.x,
                      y: initialOffset.y,
                      scale: initialOffset.scale,
                      borderRadius: 24,
                    }
              }
              transition={{ duration: reduced ? 0 : 0.42, ease: MORPH_EASE }}
              className="relative overflow-hidden bg-surface/70 shadow-[0_20px_60px_rgba(0,0,0,0.08)] ring-1 ring-black/6 will-change-transform"
            >
              <div className="relative aspect-[16/10] w-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeImage.src}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduced ? 0 : 0.16, ease: MORPH_EASE }}
                    className={
                      activeImage.fit === "cover"
                        ? "absolute inset-0"
                        : "absolute inset-0 flex items-center justify-center p-2 md:p-4"
                    }
                  >
                    <Image
                      src={activeImage.src}
                      alt={activeImage.alt}
                      fill
                      sizes="(min-width: 840px) 780px, 95vw"
                      priority
                      className={
                        activeImage.fit === "cover" ? "object-cover" : "object-contain"
                      }
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous image"
                    className="absolute top-1/2 left-3 z-10 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/90 text-heading shadow-sm ring-1 ring-black/8 backdrop-blur-sm transition-[background-color,transform] duration-(--duration-fast) ease-(--ease-out) hover:bg-white active:scale-[0.94] md:left-4"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m15 18-6-6 6-6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next image"
                    className="absolute top-1/2 right-3 z-10 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/90 text-heading shadow-sm ring-1 ring-black/8 backdrop-blur-sm transition-[background-color,transform] duration-(--duration-fast) ease-(--ease-out) hover:bg-white active:scale-[0.94] md:right-4"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </button>

                  <CarouselDots
                    count={total}
                    activeIndex={imageIndex}
                    onSelect={setImageIndex}
                  />
                </>
              )}
            </motion.div>

            {/* Staggered Info Block — fades up right as the card lands */}
            <motion.div
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: reduced ? 0 : 0.28, delay: reduced ? 0 : 0.12, ease: MORPH_EASE }}
              className="flex flex-col gap-4"
            >
              <div className="flex flex-col items-start gap-2.5 px-1">
                <h2
                  id="playground-overlay-title"
                  className="font-sans text-[20px] font-medium tracking-[-0.015em] text-heading md:text-[22px]"
                >
                  {item.title}
                </h2>
                <p className="type-body-sm max-w-[40rem] text-muted">{item.description}</p>

                {item.href &&
                  item.ctaLabel &&
                  (item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-ink-900 px-5 py-2.5 text-[14px] font-medium text-white transition-[background-color,transform] duration-(--duration-fast) ease-(--ease-out) hover:bg-ink-800 active:scale-[0.97]"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowUpRightIcon size={15} />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-ink-900 px-5 py-2.5 text-[14px] font-medium text-white transition-[background-color,transform] duration-(--duration-fast) ease-(--ease-out) hover:bg-ink-800 active:scale-[0.97]"
                    >
                      <span>{item.ctaLabel}</span>
                      <span aria-hidden>→</span>
                    </Link>
                  ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

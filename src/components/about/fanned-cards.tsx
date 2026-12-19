"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

export type PhotoCard = {
  src: string;
  alt: string;
};

const rotations = [-7, -4.5, -2, 0.5, 3, 5.5, 8];
const offsets = [14, 6, 2, 0, 4, 10, 18];

/** Spread-out spring matching xhulia.com/about fanned deck reveal */
const SPREAD_SPRING = {
  type: "spring" as const,
  stiffness: 180,
  damping: 22,
  mass: 0.9,
};

export function FannedCards({ cards }: { cards: PhotoCard[] }) {
  const [active, setActive] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.25 });
  const reduced = useReducedMotion();

  const mid = Math.floor(cards.length / 2);

  return (
    <div ref={containerRef} className="mt-8 w-full overflow-x-clip py-8 md:py-10">
      <div className="mx-auto flex items-center justify-center px-2">
        {cards.map((card, i) => {
          const isFocused = active === i;
          const distFromCenter = Math.abs(i - mid);
          const isCenter = i === mid;
          const spreadDelay = isCenter ? 0 : 0.22 + (distFromCenter - 1) * 0.065;
          const revealed = reduced || isInView;

          // When unrevealed, collapse all cards horizontally toward the center card
          // so only 1 card is visible initially, then fan outward from both sides.
          const collapseOffsetPct = (mid - i) * 72;

          return (
            <motion.button
              key={card.src}
              type="button"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              onClick={() => setActive((prev) => (prev === i ? null : i))}
              initial={
                reduced
                  ? false
                  : {
                      x: `${collapseOffsetPct}%`,
                      y: isCenter ? 0 : 6,
                      rotate: 0,
                      scale: isCenter ? 1 : 0.92,
                      opacity: isCenter ? 1 : 0,
                    }
              }
              animate={
                revealed
                  ? {
                      x: "0%",
                      rotate: isFocused ? 0 : rotations[i % rotations.length],
                      y: isFocused ? -24 : offsets[i % offsets.length],
                      scale: isFocused ? 1.06 : 1,
                      opacity: 1,
                    }
                  : undefined
              }
              transition={
                active !== null
                  ? { type: "spring", stiffness: 320, damping: 26 }
                  : { ...SPREAD_SPRING, delay: spreadDelay }
              }
              style={{
                zIndex: isFocused ? 30 : cards.length - distFromCenter,
              }}
              className="relative -ml-[62px] h-[148px] w-[110px] shrink-0 cursor-pointer overflow-hidden rounded-md border-[3px] border-white bg-surface shadow-pill first:ml-0 md:-ml-[72px] md:h-[224px] md:w-[168px] md:border-4 lg:-ml-14 lg:h-[290px] lg:w-[220px]"
              aria-label={card.alt}
            >
              <Image
                src={card.src}
                alt={card.alt}
                fill
                sizes="(min-width: 1280px) 220px, (min-width: 768px) 168px, 110px"
                className="object-cover"
              />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

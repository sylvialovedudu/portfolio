"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ease } from "@/lib/tokens";

/**
 * Matches the original Framer appear animation on sylvialeung.framer.website:
 * initial: opacity 0.001, scale 0.8, y 30 -> animate: opacity 1, scale 1, y 0
 * spring(stiffness: 150, damping: 50, mass: 1).
 */
export function HeroEnter({
  children,
  delay = 0.1,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduced ? { opacity: 0 } : { opacity: 0.001, scale: 0.8, y: 30 }}
      animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
      transition={
        reduced
          ? { duration: 0.2, delay }
          : { type: "spring", stiffness: 150, damping: 50, mass: 1, delay }
      }
    >
      {children}
    </motion.div>
  );
}

/**
 * Crisp word-by-word entrance for project titles: tight 35ms stagger,
 * ease-out settle, GPU-composited y + opacity, accessible via sr-only/aria.
 */
export function WordReveal({
  text,
  delay = 0.04,
  stagger = 0.035,
  className,
}: {
  text: string;
  delay?: number;
  stagger?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const words = text.trim().split(/\s+/);

  if (reduced) {
    return (
      <motion.span
        className={className}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        {text}
      </motion.span>
    );
  }

  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom"
        >
          <motion.span
            className="inline-block"
            initial={{ opacity: 0, y: "0.45em" }}
            animate={{ opacity: 1, y: "0em" }}
            transition={{
              duration: 0.42,
              ease: ease.out,
              delay: delay + i * stagger,
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

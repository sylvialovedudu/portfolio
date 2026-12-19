"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { CursorPill } from "@/components/ui/cursor-pill";
import { spring } from "@/lib/tokens";

/**
 * Desktop-only floating "View Project" cursor that activates when hovering any
 * element with `data-cursor="..."`. Disabled on touch devices & reduced motion.
 */
export function CustomCursor() {
  const reduced = useReducedMotion();
  const [label, setLabel] = useState<string | null>(null);
  const [enabled, setEnabled] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, spring.follow);
  const y = useSpring(rawY, spring.follow);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled || reduced) return;

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      const next = target?.getAttribute("data-cursor") ?? null;
      setLabel(next);
    };

    const onLeave = () => setLabel(null);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, reduced, rawX, rawY]);

  if (!enabled || reduced || !label) return null;

  return (
    <motion.div
      aria-hidden
      style={{ x, y }}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.14 }}
      className="pointer-events-none fixed top-0 left-0 z-[100] -translate-x-1 -translate-y-1"
    >
      <CursorPill label={label} />
    </motion.div>
  );
}

"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ease } from "@/lib/tokens";

type PillarId = "user" | "product" | "systems";

type Pillar = {
  id: PillarId;
  title: string;
  pillClass: string;
  stroke: string;
  fillIdle: string;
  fillActive: string;
  questions: string[];
  cx: number;
  cy: number;
  labelX: number;
  labelY: number;
  /** Positioned beside its corresponding circle on the centered desktop diagram */
  calloutPos: string;
};

const pillars: Pillar[] = [
  {
    id: "user",
    title: "User-Centered Thinking",
    pillClass: "border-blue text-blue bg-blue-tint/70",
    stroke: "#65b9ff",
    fillIdle: "rgba(101, 185, 255, 0.14)",
    fillActive: "rgba(101, 185, 255, 0.34)",
    questions: [
      "Who is the user?",
      "What problem are we solving for them?",
      "Where does friction occur?",
    ],
    cx: 270,
    cy: 174,
    labelX: 270,
    labelY: 78,
    calloutPos: "top-8 left-[calc(50%+270px)]",
  },
  {
    id: "product",
    title: "Product Thinking",
    pillClass: "border-orange text-orange bg-orange-tint/70",
    stroke: "#ff8839",
    fillIdle: "rgba(255, 136, 57, 0.14)",
    fillActive: "rgba(255, 136, 57, 0.34)",
    questions: [
      "How do we measure success?",
      "What are the constraints and trade-offs?",
      "Does this scale?",
    ],
    cx: 192,
    cy: 304,
    labelX: 125,
    labelY: 356,
    calloutPos: "bottom-6 right-[calc(50%+305px)]",
  },
  {
    id: "systems",
    title: "Systems Thinking",
    pillClass: "border-purple text-purple bg-purple-tint/70",
    stroke: "#a38bff",
    fillIdle: "rgba(163, 139, 255, 0.14)",
    fillActive: "rgba(163, 139, 255, 0.34)",
    questions: [
      "How does this affect the entire system?",
      "Who else interacts with this data?",
      "Is this reusable and maintainable?",
    ],
    cx: 348,
    cy: 304,
    labelX: 415,
    labelY: 356,
    calloutPos: "bottom-6 left-[calc(50%+305px)]",
  },
];

export function VennDiagram() {
  const [active, setActive] = useState<PillarId | null>(null);
  const reduced = useReducedMotion();
  const current = active ? pillars.find((p) => p.id === active) ?? null : null;

  // Lines draw in sequence once the diagram enters the viewport (plays once).
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { once: true, amount: 0.15 });
  const drawn = Boolean(reduced) || inView;
  const STEP = 0.35; // stagger between circles
  const DRAW = 0.9; // seconds per circle
  const t = (i: number, extra = 0) => (reduced ? 0 : i * STEP + extra);

  return (
    <div className="mt-8 lg:mt-10">
      {/* Centered 3-circle Venn diagram (shared across mobile & desktop) */}
      <div
        className="relative mx-auto flex w-full items-center justify-center lg:min-h-[490px]"
        onMouseLeave={() => setActive(null)}
      >
        <div
          ref={stageRef}
          className="relative aspect-[540/472] w-full max-w-[360px] shrink-0 md:max-w-[460px] lg:h-[520px] lg:w-[595px] lg:max-w-none"
        >
          <svg
            viewBox="0 0 540 472"
            className="h-full w-full overflow-visible"
            role="img"
            aria-label="Interactive Venn diagram of User-Centered Thinking, Product Thinking, and Systems Thinking"
          >
            {pillars.map((p, i) => {
              const isSelected = active === p.id;
              return (
                <g
                  key={p.id}
                  className="cursor-pointer outline-none"
                  tabIndex={0}
                  role="button"
                  aria-pressed={isSelected}
                  aria-label={p.title}
                  onMouseEnter={() => setActive(p.id)}
                  onFocus={() => setActive(p.id)}
                  onBlur={() => setActive(null)}
                  onClick={() => setActive((prev) => (prev === p.id ? null : p.id))}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActive((prev) => (prev === p.id ? null : p.id));
                    }
                  }}
                >
                  {/* rotate(180) starts each stroke at 9 o'clock and draws clockwise */}
                  <g transform={`rotate(180 ${p.cx} ${p.cy})`}>
                    <motion.circle
                      cx={p.cx}
                      cy={p.cy}
                      r={154}
                      stroke="none"
                      fill={isSelected ? p.fillActive : p.fillIdle}
                      style={{ transition: "fill 220ms ease" }}
                      initial={{ opacity: reduced ? 1 : 0 }}
                      animate={{ opacity: drawn ? 1 : 0 }}
                      transition={{ delay: t(i, DRAW * 0.6), duration: 0.5, ease: ease.out }}
                    />
                    <motion.circle
                      cx={p.cx}
                      cy={p.cy}
                      r={154}
                      fill="none"
                      stroke={p.stroke}
                      strokeWidth={isSelected ? 1.8 : 1.2}
                      strokeLinecap="round"
                      style={{ transition: "stroke-width 220ms ease" }}
                      initial={{ pathLength: reduced ? 1 : 0 }}
                      animate={{ pathLength: drawn ? 1 : 0 }}
                      transition={{ delay: t(i), duration: reduced ? 0 : DRAW, ease: ease.inOut }}
                    />
                  </g>
                </g>
              );
            })}
          </svg>

          {/* Pill labels positioned inside each circle */}
          {pillars.map((p, i) => (
            <motion.button
              key={p.id}
              type="button"
              onMouseEnter={() => setActive(p.id)}
              onFocus={() => setActive(p.id)}
              onBlur={() => setActive(null)}
              onClick={() => setActive((prev) => (prev === p.id ? null : p.id))}
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={drawn ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
              transition={{ delay: t(i, DRAW * 0.65), duration: 0.35, ease: ease.out }}
              style={{ left: `${(p.labelX / 540) * 100}%`, top: `${(p.labelY / 472) * 100}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-pill border px-2 py-0.5 text-[9.5px] font-medium whitespace-nowrap transition-[scale] duration-(--duration-fast) ease-(--ease-out) lg:px-2.5 lg:text-[11px] ${p.pillClass} ${active === p.id ? "scale-105" : ""}`}
            >
              {p.title}
            </motion.button>
          ))}

          {/* Center intersection label appears after all three lines close */}
          <motion.div
            className="pointer-events-none absolute top-[57%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-center"
            initial={reduced ? false : { opacity: 0, scale: 0.96 }}
            animate={drawn ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
            transition={{ delay: t(pillars.length - 1, DRAW + 0.1), duration: 0.45, ease: ease.out }}
          >
            <p className="text-[12px] leading-snug font-semibold text-ink-700 lg:text-[15px]">
              Balanced
              <br />
              Design Solution
            </p>
          </motion.div>
        </div>

        {/* Desktop (>= 1280px): directional hover callout beside the active circle */}
        <AnimatePresence mode="wait">
          {current && (
            <motion.div
              key={current.id}
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: ease.out }}
              className={`pointer-events-none absolute hidden w-[280px] lg:block ${current.calloutPos}`}
            >
              <h3 className="type-h5 mb-3 font-medium text-heading">{current.title}</h3>
              <ul className="flex flex-col gap-1.5">
                {current.questions.map((q) => (
                  <li key={q} className="type-body-sm flex items-start gap-2 text-body">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-ink-600" aria-hidden />
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile (<768px: stacked) & iPad (768–1279px: 3-column horizontal) below the 3-circle diagram */}
      <div className="mt-8 grid gap-7 md:grid-cols-3 lg:hidden">
        {pillars.map((p) => (
          <div key={p.id} className="flex flex-col gap-2.5">
            <h3 className="type-h5 text-heading">{p.title}</h3>
            <ul className="flex flex-col gap-1.5">
              {p.questions.map((q) => (
                <li key={q} className="type-body-sm flex items-start gap-2 text-body">
                  <span
                    className="mt-2 size-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: p.stroke }}
                    aria-hidden
                  />
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

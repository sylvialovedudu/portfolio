"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export type NavSection = { id: string; label: string };

type ScrollMetrics = {
  active: number;
  /** Per-section scroll progress (0..1) */
  progress: number[];
  /** Proportional pixel height for each segment in the rail */
  heights: number[];
  /** True while user is actively scrolling (hides labels, keeps bars visible) */
  scrolling: boolean;
  nearEnd: boolean;
};

const TOTAL_RAIL_HEIGHT = 380;
const MIN_SEG_HEIGHT = 24;

function computeSegmentHeights(rawHeights: number[]): number[] {
  const total = rawHeights.reduce((a, b) => a + b, 0);
  if (total <= 0) return rawHeights.map(() => MIN_SEG_HEIGHT);
  const clamped = rawHeights.map((h) => Math.max(MIN_SEG_HEIGHT, (h / total) * TOTAL_RAIL_HEIGHT));
  return clamped;
}

/** Tracks active section, continuous per-section fill (0..1), proportional heights, and scroll-idle state. */
function useSectionMetrics(sections: NavSection[]): ScrollMetrics {
  const [state, setState] = useState<ScrollMetrics>(() => ({
    active: 0,
    progress: sections.map(() => 0),
    heights: sections.map(() => 48),
    scrolling: false,
    nearEnd: false,
  }));

  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasScrolledOnce = useRef(false);

  useEffect(() => {
    let raf = 0;

    const measureAndCompute = (isScrollEvent: boolean) => {
      raf = 0;
      const anchor = window.innerHeight * 0.35;
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const remaining = docHeight - (scrollY + window.innerHeight);

      const els = sections.map((s) => document.getElementById(s.id));
      const tops = els.map((el) => (el ? el.getBoundingClientRect().top + scrollY : 0));

      // Section span = distance from this section's top to the next section's top (or end of article).
      const spans = els.map((el, i) => {
        if (!el) return 400;
        if (i < els.length - 1 && tops[i + 1] > tops[i]) {
          return Math.max(120, tops[i + 1] - tops[i]);
        }
        return Math.max(120, el.offsetHeight);
      });

      const heights = computeSegmentHeights(spans);
      const cursor = scrollY + anchor;

      let active = 0;
      const progress = spans.map((span, i) => {
        const start = tops[i];
        const end = start + span;
        if (remaining < 4) {
          active = sections.length - 1;
          return 1;
        }
        if (cursor <= start) return 0;
        if (cursor >= end) {
          active = i;
          return 1;
        }
        active = i;
        return Math.min(1, Math.max(0, (cursor - start) / span));
      });

      setState((prev) => ({
        active,
        progress,
        heights,
        scrolling: isScrollEvent ? true : prev.scrolling,
        nearEnd: remaining < 420,
      }));
    };

    const onScroll = () => {
      if (!hasScrolledOnce.current) hasScrolledOnce.current = true;
      if (!raf) raf = requestAnimationFrame(() => measureAndCompute(true));
      if (idleTimer.current) clearTimeout(idleTimer.current);
      idleTimer.current = setTimeout(() => {
        setState((prev) => (prev.scrolling ? { ...prev, scrolling: false } : prev));
      }, 450);
    };

    const onResize = () => {
      if (!raf) raf = requestAnimationFrame(() => measureAndCompute(false));
    };

    measureAndCompute(false);

    // Re-measure when images finish loading and change section heights.
    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (raf) cancelAnimationFrame(raf);
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };
  }, [sections]);

  return state;
}

export function SectionProgress({ sections }: { sections: NavSection[] }) {
  const metrics = useSectionMetrics(sections);
  return (
    <>
      <DesktopRail sections={sections} metrics={metrics} />
      <MobilePill sections={sections} active={metrics.active} hidden={metrics.nearEnd} />
    </>
  );
}

/** Material Design `arrow_back` icon */
function MaterialArrowBack() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
    </svg>
  );
}

/* ---------- Desktop: fixed segmented progress rail near left edge (left: 40px, top: 96px) ---------- */
function DesktopRail({ sections, metrics }: { sections: NavSection[]; metrics: ScrollMetrics }) {
  const [hovered, setHovered] = useState(false);
  const hush = metrics.scrolling && !hovered;
  const hideAtFooter = metrics.nearEnd && !hovered;

  return (
    <nav
      aria-label="Case study sections"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "fixed top-24 left-10 z-30 hidden w-[160px] flex-col gap-7 transition-opacity duration-300 ease-(--ease-out) lg:flex",
        hideAtFooter && "pointer-events-none opacity-0",
      )}
    >
      <Link
        href="/#selected-work"
        className={cn(
          "type-tag inline-flex w-fit items-center gap-1.5 font-normal text-muted",
          "transition-[opacity,color] duration-300 ease-(--ease-out) hover-fine:text-heading",
          hush && "pointer-events-none opacity-0",
        )}
      >
        <MaterialArrowBack />
        <span>Back</span>
      </Link>

      <ul className="flex flex-col gap-1.5">
        {sections.map((s, i) => {
          const isActive = i === metrics.active;
          const fill = metrics.progress[i] ?? 0;
          const height = metrics.heights[i] ?? MIN_SEG_HEIGHT;
          return (
            <li key={s.id} style={{ height }} className="flex items-start gap-3.5">
              {/* Individual vertical progress bar segment */}
              <div
                className="relative h-full w-[3px] shrink-0 overflow-hidden rounded-full bg-ink-200/80"
                aria-hidden
              >
                <div
                  className={cn(
                    "absolute inset-0 origin-top rounded-full transition-colors duration-200",
                    isActive ? "bg-ink-700" : "bg-ink-400/70",
                  )}
                  style={{ transform: `scaleY(${fill})` }}
                />
              </div>

              {/* Section label: hides while actively scrolling, fades back when scroll stops */}
              <a
                href={`#${s.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "type-tag -mt-0.5 font-normal leading-snug transition-[opacity,color] duration-300 ease-(--ease-out)",
                  isActive ? "text-heading" : "text-muted hover-fine:text-heading",
                  hush && "pointer-events-none opacity-0",
                )}
              >
                {s.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/* ---------- Tablet & mobile: floating bottom pill with a jump menu ---------- */
function MobilePill({
  sections,
  active,
  hidden,
}: {
  sections: NavSection[];
  active: number;
  hidden: boolean;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const show = !hidden || open;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div
      ref={rootRef}
      data-show={show}
      inert={!show}
      className={cn(
        "fixed bottom-4 left-1/2 z-40 w-[min(22rem,calc(100%-2rem))] -translate-x-1/2 lg:hidden",
        "transition-[opacity,transform] duration-(--duration-fast) ease-(--ease-out)",
        "data-[show=false]:pointer-events-none data-[show=false]:translate-y-3 data-[show=false]:opacity-0",
      )}
    >
      {/* Jump menu */}
      <div
        id="section-menu"
        data-open={open}
        inert={!open}
        className={cn(
          "mb-2 origin-bottom overflow-hidden rounded-md border border-border-strong bg-bg/95 shadow-pill backdrop-blur-md",
          "transition-[opacity,transform] duration-(--duration-fast) ease-(--ease-out)",
          "data-[open=false]:pointer-events-none data-[open=false]:translate-y-2 data-[open=false]:scale-[0.98] data-[open=false]:opacity-0",
        )}
      >
        <ul className="flex flex-col py-1.5">
          {sections.map((s, i) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                onClick={() => setOpen(false)}
                className={cn(
                  "type-body-sm flex gap-3 px-4 py-2.5",
                  i === active ? "text-heading" : "text-muted",
                )}
              >
                <span className="w-5 tabular-nums">{pad(i + 1)}</span>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Pill */}
      <button
        type="button"
        aria-expanded={open}
        aria-controls="section-menu"
        onClick={() => setOpen((v) => !v)}
        className="type-body-sm flex w-full items-center gap-3 rounded-pill border border-border-strong bg-bg/90 px-4 py-3 text-heading shadow-pill backdrop-blur-md active:scale-[0.98]"
      >
        <span className="text-muted tabular-nums">{pad(active + 1)}</span>
        <span className="flex-1 truncate text-left">{sections[active]?.label}</span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden
          className={cn("transition-transform duration-(--duration-fast)", open && "rotate-180")}
        >
          <path d="M6 15l6-6 6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}

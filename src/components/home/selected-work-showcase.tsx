"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import type { SelectedProject } from "@/content/projects";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section";
import { TagList } from "@/components/ui/tag";
import { WorkCard } from "@/components/ui/work-card";
import { ease } from "@/lib/tokens";

const pad = (n: number) => String(n).padStart(2, "0");

/** Individual stacked image layer that wipes in from bottom via clip-path + zooms out from 1.14 → 1.0 */
function WipeImageLayer({
  project,
  index,
  total,
  scrollYProgress,
}: {
  project: SelectedProject;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
}) {
  const segment = 1 / total;
  const start = Math.max(0, index * segment - segment * 0.25);
  const end = index * segment + segment * 0.25;

  const clipPath = useTransform(
    scrollYProgress,
    index === 0 ? [0, 1] : [start, end],
    index === 0
      ? ["inset(0% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]
      : ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"],
  );

  const scale = useTransform(
    scrollYProgress,
    index === 0 ? [0, segment] : [start, end],
    index === 0 ? [1, 1.04] : [1.14, 1],
  );

  return (
    <motion.div
      style={{ clipPath, zIndex: index + 1 }}
      className="absolute inset-0 overflow-hidden bg-surface"
    >
      <motion.div style={{ scale }} className="relative h-full w-full will-change-transform">
        <Image
          src={project.cover}
          alt={project.coverAlt}
          fill
          priority={index === 0}
          sizes="(min-width: 1280px) 780px, (min-width: 768px) 760px, 95vw"
          className="object-cover"
        />
      </motion.div>
    </motion.div>
  );
}

export function SelectedWorkShowcase({
  title,
  projects,
}: {
  title?: string;
  projects: SelectedProject[];
}) {
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(projects.length - 1, Math.max(0, Math.floor(v * projects.length)));
    if (idx !== activeIndex) setActiveIndex(idx);
  });

  // Reduced-motion fallback: static accessible stack of cards
  if (reduced) {
    return (
      <div className="container-content flex flex-col gap-5">
        {title && <SectionHeader title={title} className="mb-4" />}
        {projects.map((project) => (
          <WorkCard
            key={project.slug}
            index={project.index}
            total={projects.length}
            title={project.title}
            tags={project.tags}
            image={project.cover}
            imageAlt={project.coverAlt}
            href={project.href}
          />
        ))}
      </div>
    );
  }

  const active = projects[activeIndex] ?? projects[0];

  return (
    <div ref={trackRef} className="relative h-[500vh] lg:h-[540vh]">
      <div className="sticky top-0 flex h-dvh w-full flex-col justify-center overflow-hidden py-6 md:py-0">
        {title && (
          <div className="container-content mb-5 md:mb-7 lg:mb-8">
            <SectionHeader title={title} />
          </div>
        )}
        <div className="container-content grid grid-cols-1 gap-5 md:grid-cols-[1.2fr_1fr] md:items-center md:gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          {/* Media Frame: consistent 4:3 on phone/iPad; tall split frame on desktop */}
          <div className="relative aspect-[4/3] max-h-[44vh] w-full overflow-hidden rounded-[22px] bg-surface md:max-h-[58vh] md:rounded-[28px] lg:aspect-auto lg:h-[min(66vh,580px)] lg:max-h-none lg:rounded-[32px]">
            <Link
              href={active.href}
              aria-label={`View project: ${active.title}`}
              data-cursor="View Project"
              className="relative block h-full w-full"
            >
              {projects.map((project, i) => (
                <WipeImageLayer
                  key={project.slug}
                  project={project}
                  index={i}
                  total={projects.length}
                  scrollYProgress={scrollYProgress}
                />
              ))}
            </Link>
          </div>

          {/* Text Column: matches container-content width across phone, iPad & desktop */}
          <div className="flex flex-col justify-between gap-4 md:gap-8 lg:h-[min(66vh,580px)] lg:gap-6 lg:py-6">
            {/* Top counter */}
            <div className="flex items-baseline gap-1.5">
              <AnimatePresence mode="wait">
                <motion.span
                  key={active.index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22, ease: ease.out }}
                  className="font-serif text-[22px] leading-none tracking-[-0.02em] text-heading tabular-nums md:text-[30px] lg:text-[40px]"
                >
                  {pad(active.index)}
                </motion.span>
              </AnimatePresence>
              <span className="type-body-sm text-muted tabular-nums">/ {pad(projects.length)}</span>
            </div>

            {/* Middle: Title + Pill CTA */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active.slug}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.32, ease: ease.out }}
                className="flex flex-col items-start gap-4 lg:gap-5"
              >
                <h3 className="font-serif text-[18px] leading-[1.4] tracking-[-0.015em] text-heading text-balance md:text-[22px] md:leading-[1.4] lg:text-[28px] lg:leading-[1.38] lg:tracking-[-0.02em]">
                  {active.title}
                </h3>
                <Button variant="primary" href={active.href}>
                  View project
                </Button>
              </motion.div>
            </AnimatePresence>

            {/* Bottom (iPad & Desktop, hidden on phones): Tags grouped tightly above summary */}
            <div className="hidden md:mt-2 md:block lg:mt-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.slug}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.32, delay: 0.05, ease: ease.out }}
                  className="flex flex-col gap-3"
                >
                  <TagList tags={active.tags} />
                  <p className="type-body-sm max-w-[26rem] text-muted">{active.summary}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

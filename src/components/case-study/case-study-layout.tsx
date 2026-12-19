import Image from "next/image";
import { Children, type ReactNode } from "react";
import { Eyebrow, Heading, Text } from "@/components/ui/typography";
import { MetaRow, type MetaItem } from "@/components/ui/meta-row";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { HeroEnter, WordReveal } from "@/components/home/hero-enter";
import { SectionProgress, type NavSection } from "./section-progress";
import { cn } from "@/lib/cn";

export type { NavSection };

/**
 * Centered case-study layout (96px top, 80px side margin, 120px bottom on desktop)
 * with the progress rail pinned at left: 40px, top: 96px — matching dhrupad.site/#fina.
 */
export function CaseStudyShell({ sections, children }: { sections: NavSection[]; children: ReactNode }) {
  return (
    <div className="relative mx-auto w-full px-(--gutter) py-12 pb-28 lg:pt-24 lg:pb-[120px]">
      <SectionProgress sections={sections} />
      <article className="mx-auto flex min-w-0 w-full max-w-[840px] flex-col gap-16 lg:gap-20">
        {children}
      </article>
    </div>
  );
}

/** Title, hero and meta enter with the same Framer spring effect as the homepage hero. */
export function CaseStudyHeader({
  title,
  heroSrc,
  heroAlt,
  meta,
}: {
  title: string;
  heroSrc: string;
  heroAlt: string;
  meta: MetaItem[];
}) {
  return (
    <header className="flex flex-col gap-10">
      <Heading level="h2" as="h1">
        <WordReveal text={title} delay={0.04} stagger={0.035} />
      </Heading>
      <HeroEnter delay={0.14}>
        <div className="overflow-hidden rounded-lg bg-surface">
          <Image
            src={heroSrc}
            alt={heroAlt}
            width={2000}
            height={1400}
            priority
            sizes="(min-width: 1200px) 960px, 100vw"
            className="h-auto w-full object-cover"
          />
        </div>
      </HeroEnter>
      <HeroEnter delay={0.2}>
        <MetaRow items={meta} className="border-b border-border-strong pb-10" />
      </HeroEnter>
    </header>
  );
}

/** A case-study section. Each child block reveals on its own as it scrolls in. */
export function CaseStudySection({
  id,
  eyebrow,
  title,
  children,
  className,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("flex flex-col gap-6", className)}>
      {(eyebrow || title) && (
        <ScrollReveal className="flex flex-col gap-2">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          {title && <Heading level="h3">{title}</Heading>}
        </ScrollReveal>
      )}
      {Children.map(children, (child) => (child ? <ScrollReveal>{child}</ScrollReveal> : null))}
    </section>
  );
}

/**
 * Body copy at a comfortable ~65ch measure. A string with blank lines becomes separate
 * paragraphs; single newlines collapse to spaces so no mid-sentence breaks appear.
 */
export function CaseStudyProse({ children, className }: { children: ReactNode; className?: string }) {
  if (typeof children === "string") {
    const paragraphs = children
      .split(/\n\s*\n/)
      .map((p) => p.replace(/\s*\n\s*/g, " ").trim())
      .filter(Boolean);
    return (
      <div className={cn("flex flex-col gap-4", className)}>
        {paragraphs.map((p, i) => (
          <Text key={i}>{p}</Text>
        ))}
      </div>
    );
  }
  return <Text className={className}>{children}</Text>;
}

export function CaseStudyBullets({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item} className="type-body flex items-start gap-3">
          <span className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-ink-500" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function CaseStudyImage({
  src,
  alt,
  fullBleed = false,
  framed = false,
  className,
}: {
  src: string;
  alt: string;
  /** Edge-to-edge within the content column (no card background). */
  fullBleed?: boolean;
  /** Adds soft padded stage around the screenshot with subtle rounded border and shadow. */
  framed?: boolean;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        "self-start overflow-hidden",
        framed
          ? "w-full rounded-[20px] bg-surface p-6 md:p-10 lg:p-14"
          : cn("rounded-md", !fullBleed && "bg-surface"),
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        width={2400}
        height={1400}
        sizes="(min-width: 1200px) 960px, 100vw"
        className={cn(
          "h-auto w-full object-cover",
          framed && "rounded-[12px] shadow-[0_12px_36px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.06]",
        )}
      />
    </figure>
  );
}

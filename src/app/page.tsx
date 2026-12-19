import { Heading, Text } from "@/components/ui/typography";
import { Section, SectionHeader } from "@/components/ui/section";
import { HeroEnter } from "@/components/home/hero-enter";
import { KeyboardHero } from "@/components/home/keyboard-hero";
import { VennDiagram } from "@/components/home/venn-diagram";
import { CustomCursor } from "@/components/home/custom-cursor";
import { SelectedWorkShowcase } from "@/components/home/selected-work-showcase";
import { selectedProjects } from "@/content/projects";

export default function HomePage() {
  return (
    <>
      <CustomCursor />

      {/* Hero */}
      <section className="container-content flex flex-col items-center pt-12 pb-8 text-center md:pt-16">
        <HeroEnter delay={0.04}>
          <Text size="body-sm" tone="body">
            Hi! I&apos;m Sylvia Leung
          </Text>
        </HeroEnter>
        <HeroEnter delay={0.1}>
          <Heading level="display" className="mt-4 max-w-[40rem]">
            I design products that feel simple, even when they are not.
          </Heading>
        </HeroEnter>
        <HeroEnter delay={0.16}>
          <Text size="body-sm" className="mt-4 max-w-[36rem]">
            Currently designing a complex B2B finance platform and playing with AI
          </Text>
        </HeroEnter>
        <HeroEnter delay={0.22}>
          <Text size="caption" className="mt-5">
            Click or tap an item to explore
          </Text>
        </HeroEnter>

        <HeroEnter delay={0.18} className="w-full">
          <KeyboardHero />
        </HeroEnter>
      </section>

      {/* My Design Practice */}
      <Section id="design-practice">
        <SectionHeader
          title="My Design Practice"
          subtitle="Great design is a balancing act. Here’s how I connect empathy, strategy, and systems to craft thoughtful products."
        />
        <VennDiagram />
      </Section>

      {/* My Selected Work — pinned Marimba-style split showcase */}
      <section id="selected-work" className="scroll-mt-0 pb-(--section-gap)">
        <SelectedWorkShowcase title="My Selected Work" projects={selectedProjects} />
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { Heading, Text } from "@/components/ui/typography";
import { Card } from "@/components/ui/card";
import { FannedCards } from "@/components/about/fanned-cards";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "Sylvia Leung — UI/UX designer with 5+ years of experience crafting mobile apps, websites, and enterprise platforms across Hong Kong and Taiwan.",
};

type Experience = {
  company: string;
  role: string;
  period: string;
  summary: string;
};

const experienceGroups: { region: string; items: Experience[] }[] = [
  {
    region: "Based in Hong Kong",
    items: [
      {
        company: "Banclogix",
        role: "UX Designer",
        period: "2025 – 2026",
        summary:
          "Designed and improved an AI-powered Dealing & Treasury Management platform that monitors treasury workflows and supports liquidity decision-making.",
      },
    ],
  },
  {
    region: "Based in Taiwan",
    items: [
      {
        company: "CXC Studio",
        role: "UX Designer",
        period: "2023 – 2025",
        summary:
          "Led payment standardisation and rolled it out across 3 in-house products. Mentored new designers and tracked team progress closely.",
      },
      {
        company: "Funpodium",
        role: "UX Designer",
        period: "2021 – 2023",
        summary:
          "Led an app redesign, achieving 70% user satisfaction with the new interface and improving overall usability.",
      },
      {
        company: "eCloudvalley",
        role: "UX Designer, BA, Marketing",
        period: "2019 – 2021",
        summary:
          "Designed and launched a cloud-based data lake MVP, and prepared tailored pitch materials by researching industry trends and proposing cloud solutions.",
      },
    ],
  },
];

const values = [
  {
    title: "Be Empathetic",
    copy: "As a UX/UI designer, I balance user needs and emotions with PM and developer constraints to deliver intuitive, feasible solutions.",
  },
  {
    title: "Learn and Be Curious",
    copy: "I continuously stay updated on industry trends and actively collaborate with peers and stakeholders to exchange insights and challenge assumptions.",
  },
  {
    title: "Insist on the Highest Standards",
    copy: "Focused on detail, aesthetics, and usability, I run rigorous design QA to deliver exceptional user experiences.",
  },
];

const littleThings = [
  { src: "/images/media/xzhCf8pglYwKdQzPMWBR971KHp0.png", alt: "Daily life & food illustration card 1" },
  { src: "/images/media/aiEI65Spn4BEjLta7HlQcQFvHg.png", alt: "Daily life & travel photo card 2" },
  { src: "/images/media/iWLNx13muebM0yxrxJ1bIQ0iw.png", alt: "Coffee & pastry photo card 3" },
  { src: "/images/media/xlcuBOtVbGjr2uXPM8RncszxIw.png", alt: "Creative hobby photo card 4" },
  { src: "/images/media/SFbSBY4JXVlUJrWpk7CwAFOJk.png", alt: "Travel memory photo card 5" },
  { src: "/images/media/m33qoCBA6Yex64E663Ifp582c.png", alt: "Illustration sketch photo card 6" },
  { src: "/images/media/9cNTWhpmVv14mJjbQm8hKoiE7g.png", alt: "Daily life photo card 7" },
];

export default function AboutMePage() {
  return (
    <div className="container-content flex flex-col gap-20 py-12 md:gap-24 md:py-16">
      {/* Intro & Portrait */}
      <section className="grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-14">
        <ScrollReveal className="relative mx-auto w-full max-w-[340px]">
          <div className="overflow-hidden rounded-[50%] bg-surface">
            <Image
              src="/images/media/d89Fx6WmHqCTsh3xKGBE3jzofA.png"
              alt="Portrait of Sylvia Leung outdoors with mountains in the background"
              width={862}
              height={924}
              priority
              className="h-auto w-full object-cover"
            />
          </div>
          <Image
            src="/images/media/crF0ZLK9WCV5F7noqsSh6hWBCug.png"
            alt=""
            width={151}
            height={176}
            className="pointer-events-none absolute bottom-10 -left-5 w-20 select-none md:w-24"
          />
        </ScrollReveal>

        <div className="flex flex-col gap-5">
          <ScrollReveal delay={0.05}>
            <Heading level="h2" as="h1">
              Yaho ~ I&apos;m Sylvia Leung.
            </Heading>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <Text>
              I&apos;m a UI/UX designer with 5+ years of experience crafting mobile apps, websites,
              and enterprise platforms. My design approach is rooted in user empathy, structural
              thinking, and business viability.
            </Text>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <Text>
              As a designer, I bridge the gap between user stories and strategic product solutions.
              Lately, I&apos;ve been diving into vibe coding and product management to build
              delightful, interactive experiences and tools.
            </Text>
          </ScrollReveal>
        </div>
      </section>

      {/* Work Experience */}
      <section className="flex flex-col gap-8">
        <ScrollReveal>
          <Heading level="h3" as="h2">
            Work experience
          </Heading>
        </ScrollReveal>

        <div className="flex flex-col gap-10">
          {experienceGroups.map((group) => (
            <div key={group.region} className="flex flex-col gap-4 border-t border-border-strong pt-6">
              <ScrollReveal>
                <p className="type-caption">{group.region}</p>
              </ScrollReveal>
              <div className="flex flex-col divide-y divide-border">
                {group.items.map((item, idx) => (
                  <ScrollReveal
                    key={item.company}
                    delay={idx * 0.06}
                    className="grid gap-3 py-5 md:grid-cols-[12rem_10rem_1fr] md:gap-8"
                  >
                    <div>
                      <p className="type-h5 font-medium text-heading">{item.company}</p>
                      <p className="type-body-sm text-muted">{item.role}</p>
                    </div>
                    <p className="type-body-sm text-muted">{item.period}</p>
                    <Text size="body-sm">{item.summary}</Text>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* My Values */}
      <section className="flex flex-col gap-8">
        <ScrollReveal>
          <Heading level="h3" as="h2">
            My Values
          </Heading>
        </ScrollReveal>
        <div className="grid gap-4 md:grid-cols-3">
          {values.map((v, idx) => (
            <ScrollReveal key={v.title} delay={idx * 0.08} className="flex">
              <Card className="flex w-full flex-col gap-3 p-6">
                <Heading level="h5" as="h3" className="font-medium">
                  {v.title}
                </Heading>
                <Text size="body-sm">{v.copy}</Text>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* My Little Things */}
      <section className="flex flex-col gap-4">
        <ScrollReveal>
          <Heading level="h3" as="h2">
            My Little Things
          </Heading>
        </ScrollReveal>
        <ScrollReveal delay={0.06}>
          <Text>
            Outside of design, I&apos;m usually illustrating daily life and food, hunting down great
            croissants and handmade coffee, planning my next journey, taking online courses, or
            experimenting with a new creative hobby — not always successfully!
          </Text>
        </ScrollReveal>
        <ScrollReveal delay={0.12}>
          <FannedCards cards={littleThings} />
        </ScrollReveal>
      </section>
    </div>
  );
}

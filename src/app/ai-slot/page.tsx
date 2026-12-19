import type { Metadata } from "next";
import {
  CaseStudyBullets,
  CaseStudyHeader,
  CaseStudyImage,
  CaseStudyProse,
  CaseStudySection,
  CaseStudyShell,
} from "@/components/case-study/case-study-layout";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export const metadata: Metadata = {
  title: "Personalizing Casino Content with AI Recommendations",
  description:
    "Designing AI-powered slot game recommendations and transparent game detail sheets across web and mobile.",
};

export default function AiSlotPage() {
  return (
    <CaseStudyShell
      sections={[
        { id: "overview", label: "Overview" },
        { id: "result", label: "Result" },
        { id: "ux-audit", label: "UX Audit" },
        { id: "competitors", label: "Competitor Survey" },
        { id: "strategy", label: "UX Strategy" },
        { id: "new-design", label: "IA & New Design" },
        { id: "reflection", label: "Reflection" },
      ]}
    >
      <CaseStudyHeader
        title="Personalizing Casino Content with AI Recommendations"
        heroSrc="/images/media/6mDpHYJZVLA4kWSlFIFfTECConk.png"
        heroAlt="AI-powered casino recommendation experience on desktop and mobile"
        meta={[
          { label: "Role", value: "Design, prototype" },
          { label: "Team", value: "Product Design, BA, FE, BE" },
          { label: "Timeline", value: "2024 – 2025" },
        ]}
      />

      <CaseStudySection id="overview" title="Background">
        <CaseStudyProse>
          The brand is a well-established online gambling and sports betting platform, known for its
          variety of services across casino games. Increasingly, companies in the slot game industry
          are adopting AI-powered recommendation systems because of their ability to significantly
          enhance user engagement, satisfaction, and profitability.
        </CaseStudyProse>
      </CaseStudySection>

      <CaseStudySection id="result" title="Result">
        <CaseStudyBullets
          items={[
            "Reduced discovery friction, helping players effortlessly navigate massive game catalogs.",
            "Accelerated player decision-making speed with optimized detail sheets featuring transparent key metrics (RTP, Volatility).",
            "Re-engaged users and drove sustained platform play time.",
          ]}
        />
      </CaseStudySection>

      <CaseStudySection id="ux-audit" title="UX Audit">
        <CaseStudyProse>
          In step 2, I broke down the complete gaming journey into 6 stages paired with the actions
          and pain points users may face. This framework served as an essential skeleton for further
          analysis.
        </CaseStudyProse>
        <CaseStudyImage
          src="/images/media/fUYoAkkyTyPEQW1SlZLWvRP7hoQ.png"
          alt="6-stage gaming journey UX audit framework"
        />
      </CaseStudySection>

      <CaseStudySection id="competitors" title="Competitor Survey">
        <CaseStudyProse>
          I picked 5 competitor sites and captured valuable concepts, innovative features, and
          user-centric designs.
        </CaseStudyProse>
        <CaseStudyImage
          src="/images/media/e2aL9NwZLqI0934aICYaf0ZrSBA.png"
          alt="Competitor survey comparison across 5 casino platforms"
        />
      </CaseStudySection>

      <CaseStudySection id="strategy" title="UX Strategy">
        <CaseStudyProse>Here are some of the key insights I uncovered.</CaseStudyProse>
        <CaseStudyImage
          src="/images/media/uaqxNBWrHneM9XVqErWvNhVyM0.png"
          alt="UX strategy insights for AI-driven game discovery"
        />
      </CaseStudySection>

      <CaseStudySection id="new-design" title="IA Chart">
        <CaseStudyImage
          src="/images/media/UHaqgJe4cDepYv9rUngNPdVGM.png"
          alt="Information architecture chart for personalized slot game discovery"
        />
      </CaseStudySection>

      <CaseStudySection title="Design Pattern & New Design">
        <CaseStudyImage
          src="/images/media/w84ZnCguU4v3T6qjdtEjxI076o.png"
          alt="Recommendation design patterns and component library"
        />
      </CaseStudySection>

      {/* Showcase screens, edge-to-edge in the content column */}
      <div className="flex flex-col gap-6">
        {[
          ["WieLPoE5Qwq0KXi6P19MAeEQAw", "Full showcase of personalized recommendation feed and detail sheets"],
          ["VEQ7qIgEoleBP8G8XcDEILs9A", "Game discovery UI highlighting RTP and volatility metrics"],
          ["ZcXqdYNmZ6pBlQSV9vEVT8pYFNQ", "Personalized game categories across desktop and mobile"],
          ["HIrhbnvGTbvj9efJuUwPBvyjzI", "Player re-engagement recommendation cards"],
        ].map(([id, alt]) => (
          <ScrollReveal key={id}>
            <CaseStudyImage fullBleed src={`/images/media/${id}.png`} alt={alt} />
          </ScrollReveal>
        ))}
      </div>

      <CaseStudySection id="reflection" title="Reflection">
        <CaseStudyProse>
          {`This project was my first experience working with AI-driven recommendations and offered me a deep understanding of both design and research processes. I feel grateful that earning the AWS Big Data Certification provided me with a solid foundation in data-driven products. This knowledge made it easier to understand the mechanisms behind recommendation systems and their integration into the user experience.

Moreover, I gained teamwork skills during this project. Several stakeholders were involved, including the project management team, SEO team, and product marketing. This cross-functional collaboration required reviews of mockup details and discussions about data feasibility. Our design managers made multiple revisions throughout the process to perfect the model flow. This iterative approach meant that the design changed significantly over time. In order to navigate these changes, I learned to maintain flexibility, not only in design execution but also in my mindset. Adopting a growth mindset allowed me to view each iteration as an opportunity for improvement rather than a setback.`}
        </CaseStudyProse>
      </CaseStudySection>
    </CaseStudyShell>
  );
}

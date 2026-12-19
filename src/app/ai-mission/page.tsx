import Image from "next/image";
import type { Metadata } from "next";
import {
  CaseStudyBullets,
  CaseStudyHeader,
  CaseStudyImage,
  CaseStudyProse,
  CaseStudySection,
  CaseStudyShell,
} from "@/components/case-study/case-study-layout";
import { Carousel } from "@/components/ui/carousel";

export const metadata: Metadata = {
  title: "Streamlining Workflow Management for Treasury Operations",
  description:
    "Revamping the AI Mission feature inside an enterprise Dealing & Treasury Management System (DTMS) for Operations, Sales, and Compliance teams.",
};

export default function AiMissionPage() {
  return (
    <CaseStudyShell
      sections={[
        { id: "overview", label: "Overview" },
        { id: "result", label: "Result" },
        { id: "research", label: "Focus Interview" },
        { id: "problem", label: "Define Problem" },
        { id: "journey", label: "User Journey" },
        { id: "new-design", label: "New Design" },
        { id: "reflection", label: "Reflection" },
      ]}
    >
      <CaseStudyHeader
        title="Streamlining Workflow Management for Treasury Operations"
        heroSrc="/images/media/UGFHBUn8G7G1yEvor6PhBXw7l0.jpeg"
        heroAlt="AI Mission treasury workflow table displayed on a tablet"
        meta={[
          { label: "Role", value: "User interview, mockup flow, prototype" },
          { label: "Team", value: "Product Manager, Sales, Operations, Compliance" },
          { label: "Timeline", value: "2025 Oct – Nov" },
        ]}
      />

      <CaseStudySection id="overview" title="Background">
        <CaseStudyProse>
          Dealing and Treasury Management System (DTMS) is an FX company&apos;s internal platform
          designed to manage daily missions and tasks across different roles — Operations, Sales, and
          Compliance. Our team was responsible for revamping the entire feature to streamline the
          experience and boost efficiency.
        </CaseStudyProse>
      </CaseStudySection>

      <CaseStudySection id="result" title="Result">
        <CaseStudyBullets
          items={[
            "Redesigned the table architecture, reducing data noise and cognitive load for 3 teams.",
            "Increased end-to-end task status visibility across complex multi-step FX operations.",
            "Saved time and sped up daily operational tasks.",
          ]}
        />
      </CaseStudySection>

      <CaseStudySection id="research" eyebrow="Design process" title="Focus Interview">
        <CaseStudyProse>
          The Product Manager and I conducted 3 focus group sessions with our main user groups —
          Operations, Sales, and Compliance. We explored their daily workflows within AI Mission,
          identifying pain points, unmet needs, and aspects that were working well.
        </CaseStudyProse>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              src: "/images/media/rtEMKy9EN9NqDQgo3Y3X9US6lA.png",
              alt: "Focus group interview notes and workflow synthesis board",
            },
            {
              src: "/images/media/KLiVtQw6OdRo9qvDU4BWpwbdAI.png",
              alt: "User role comparison matrix across Operations, Sales, and Compliance",
            },
            {
              src: "/images/media/O1u2ugtvUZMZMO3jJtbhBNhlu4k.png",
              alt: "Key pain points and affinity clustering diagram",
            },
          ].map((item) => (
            <figure
              key={item.src}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-white ring-1 ring-black/[0.06]"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1200px) 280px, (min-width: 768px) 33vw, 100vw"
                className="object-contain p-2"
              />
            </figure>
          ))}
        </div>
      </CaseStudySection>

      <CaseStudySection id="problem" title="Define Problem">
        <CaseStudyProse>
          After reviewing the interview findings, we identified several key problems in the current
          AI Mission experience.
        </CaseStudyProse>
        <CaseStudyBullets
          items={[
            "Information Architecture Failure: The default view lacked hierarchy and role awareness.",
            "Broken Search & Filter Model: Users had no effective way to locate specific missions.",
            "Visual Noise & Low Signal: Low data density and poor layout structure forced excessive scrolling.",
          ]}
        />
      </CaseStudySection>

      <CaseStudySection id="journey" title="User Journey">
        <CaseStudyImage
          src="/images/media/dwkU0IDr3AI41kEoq7o7s0X8GII.png"
          alt="End-to-end treasury operations user journey diagram"
        />
      </CaseStudySection>

      <CaseStudySection id="new-design" eyebrow="New Design" title="Restructure Mission Information">
        <CaseStudyProse>
          Restructured the information from top to bottom: mode switch, customized view shortcuts,
          table controls, and data table.
        </CaseStudyProse>
        <CaseStudyImage
          src="/images/media/oQpakZNQ5bIkn4iYSqUDPcoMeas.png"
          alt="Restructured AI Mission table layout showing top-to-bottom information hierarchy"
        />
      </CaseStudySection>

      <CaseStudySection title="Customized View">
        <CaseStudyProse>
          User interviews across three key roles revealed contrasting data requirements: Sales needs
          a high-level view of overall progress, while Operations focuses on individual tasks. We
          introduced customizable views to tailor data displays to each user group&apos;s primary
          focus.
        </CaseStudyProse>
        <CaseStudyImage
          src="/images/media/9tofUPGmjDhtzmeajlcVrjqNOg.png"
          alt="Role-based customized table views for Sales and Operations"
        />
      </CaseStudySection>

      <CaseStudySection title="Filter, Edit Column, and Group By">
        <CaseStudyProse>
          To maximize table flexibility, data controls such as Filter, Group By, and Column
          Customization play a critical role. They empower users to effortlessly curate their views
          by stripping away irrelevant data and tailoring the table layout to their specific
          operational needs.
        </CaseStudyProse>
        <Carousel
          slides={[
            {
              src: "/images/media/AQewdQguP2IRr5C2AIdopisHU.png",
              alt: "Table filter and group-by controls mockup",
            },
            {
              src: "/images/media/ri32H6S5xzouaz134c0SFTbVU.png",
              alt: "Column customization drawer and view configuration mockup",
            },
          ]}
        />
      </CaseStudySection>

      <CaseStudySection title="Full Picture of the Mission">
        <CaseStudyProse>
          We replaced the side panel with a spacious full-page detail layout. This redesign elevates
          key task metadata and introduces an interactive visual workflow diagram, giving users
          instant visibility into overall progress and task status.
        </CaseStudyProse>
        <CaseStudyImage
          src="/images/media/QztDPOH5wNosxXZzmYrqVnjGEcs.png"
          alt="Full-page mission detail screen with visual workflow diagram and task metadata"
        />
      </CaseStudySection>

      <CaseStudySection id="reflection" title="Reflection">
        <CaseStudyProse>
          Working on an internal platform taught me that enterprise UX is all about speed and
          operational throughput. Every second saved in search, table filtering, or navigation scales
          directly across an employee&apos;s workday. Plus, having direct access to internal users
          created an incredible feedback loop — allowing me to gather candid insights quickly and
          iterate on the product with agility.
        </CaseStudyProse>
      </CaseStudySection>
    </CaseStudyShell>
  );
}

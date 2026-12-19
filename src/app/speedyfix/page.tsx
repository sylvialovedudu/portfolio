import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { Heading } from "@/components/ui/typography";
import { Carousel } from "@/components/ui/carousel";
import {
  CaseStudyBullets,
  CaseStudyHeader,
  CaseStudyImage,
  CaseStudyProse,
  CaseStudySection,
  CaseStudyShell,
} from "@/components/case-study/case-study-layout";

export const metadata: Metadata = {
  title: "Designing & Building an Auto Maintenance Operations Platform with AI",
  description:
    "How I combined a real operations manager interview, AI-assisted IA, Figma Agent wireframes, and Antigravity (shadcn/ui + Motion) to design and build SpeedyFix from 0 to 1.",
};

const personaHighlights = [
  {
    label: "Daily Task",
    items: [
      "Oversee service bays and technician workload.",
      "Ensure timely completion of jobs.",
      "Communicate with customers about delays or completion.",
      "Approve urgent part orders and escalate complex issues.",
    ],
  },
  {
    label: "Goal",
    items: [
      "Increase shop throughput and reduce overdue jobs.",
      "Optimise technician workload.",
      "Improve customer satisfaction by minimising delays.",
    ],
  },
];

export default function SpeedyFixPage() {
  return (
    <CaseStudyShell
      sections={[
        { id: "overview", label: "Overview" },
        { id: "result", label: "Result" },
        { id: "journey", label: "User Journey" },
        { id: "interview", label: "Interview" },
        { id: "ia-wireframes", label: "IA & Wireframes" },
        { id: "design-result", label: "Design Result" },
        { id: "reflection", label: "Reflection" },
      ]}
    >
      <CaseStudyHeader
        title="Designing & Building an Auto Maintenance Operations Platform with AI"
        heroSrc="/images/work/speedyfix/hero-mockup.jpg"
        heroAlt="SpeedyFix auto maintenance operations platform displayed on a MacBook Pro inside an auto repair shop"
        meta={[
          { label: "Stack", value: "AI Research, Figma Agent, Antigravity, shadcn/ui, Motion" },
          { label: "Timeline", value: "2026 Dec" },
          {
            label: "View site",
            value: "SpeedyFix Platform",
            href: "https://speedyfix-ops.vercel.app",
          },
        ]}
      />

      <CaseStudySection id="overview" title="Background">
        <CaseStudyProse>
          SpeedyFix is an auto maintenance operations assignment focused on helping independent
          repair shops manage walk-ins, fleet contracts, technicians, service bays, and parts
          approvals in one place. The design started with a rough persona: Daniel, a Shop Operations
          Manager.
        </CaseStudyProse>

        <Card className="flex flex-col gap-5 p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-4">
            <Heading level="h5" as="h4" className="font-medium">
              Persona — Daniel
            </Heading>
            <span className="type-caption text-muted">Service / Shop Operations Manager</span>
          </div>
          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            {personaHighlights.map((item) => (
              <div key={item.label} className="flex flex-col gap-2">
                <p className="type-caption text-heading">{item.label}</p>
                <ul className="flex flex-col gap-1.5">
                  {item.items.map((bullet) => (
                    <li key={bullet} className="type-body-sm flex items-start gap-2 text-body">
                      <span className="mt-[0.6em] size-1 shrink-0 rounded-full bg-ink-500" aria-hidden />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Card>
      </CaseStudySection>

      <CaseStudySection id="result" title="Result">
        <CaseStudyBullets
          items={[
            "Went from rough assignment brief to a live, interactive web app using an AI-assisted workflow.",
            "Turned real shift-management pain points into skill-matched dispatch, workload visibility, and early risk triage.",
            "Built a reusable design system in Antigravity with shadcn/ui and Motion.",
          ]}
        />

        <figure className="overflow-hidden rounded-md bg-surface">
          <video
            src="/images/work/speedyfix/workflow.webm"
            autoPlay
            muted
            playsInline
            aria-label="SpeedyFix AI-assisted design-to-code workflow demonstration"
            className="h-auto w-full object-cover"
          />
        </figure>
      </CaseStudySection>

      <CaseStudySection id="journey" eyebrow="Design Process" title="AI-Assisted Discovery & User Journey">
        <CaseStudyProse>
          I used AI to explore auto shop operations, uncover edge cases, and map Daniel&apos;s
          5-stage journey — from morning shop overview and risk detection to resource allocation and
          customer updates.
        </CaseStudyProse>
        <CaseStudyImage
          src="/images/work/speedyfix/user-journey.jpg"
          alt="5-stage User Journey of Daniel mapping operational questions and product opportunities"
        />
      </CaseStudySection>

      <CaseStudySection id="interview" title="Analogous User Interview">
        <CaseStudyProse>
          To ground the design in real behavior, I interviewed a friend who manages a cleaning
          team&apos;s shifts and site allocation — a role with the same dispatch and capacity
          pressures. Her feedback shaped three core features: skill-matching, workload visibility,
          and early risk detection.
        </CaseStudyProse>

        <CaseStudyImage
          src="/images/work/speedyfix/interview-findings.jpg"
          alt="Interview findings from the Cleaning Services Manager mapping three pain points to design opportunities"
        />
      </CaseStudySection>

      <CaseStudySection id="ia-wireframes" title="Information Architecture & Figma Agent Wireframes">
        <CaseStudyProse>
          I synthesized the journey and interview into a sitemap, scoping this task to core daily
          operations. Then I used Figma Agent to generate wireframes structured around clear
          summaries and entry points instead of exposing every detail at once.
        </CaseStudyProse>
        <CaseStudyImage
          src="/images/work/speedyfix/sitemap.jpg"
          alt="SpeedyFix Sitemap Overview highlighting core modules included in the task scope"
        />
        <Carousel
          autoPlayMs={5000}
          slides={[
            {
              src: "/images/work/speedyfix/wireframe-1.jpg",
              alt: "Annotated Figma Agent dashboard wireframe showing KPI overview, At-risk Jobs, Technician Workload, Service Bay Status, and Predictive Maintenance",
            },
            {
              src: "/images/work/speedyfix/wireframe-2.jpg",
              alt: "Annotated Figma Agent wireframe for Follow-up Items covering Parts & Inventory, Pending Customer Approvals, and the 3-tier Design Concept",
            },
            {
              src: "/images/work/speedyfix/wireframe-3-jobs.jpg",
              alt: "Annotated Figma Agent Jobs table wireframe highlighting status tabs, filter controls, overdue task emphasis, and row CTAs",
            },
            {
              src: "/images/work/speedyfix/wireframe-4-assign-approve.jpg",
              alt: "Annotated Figma Agent wireframes for Assign / Reassign technician dialog and Approve Parts modal",
            },
            {
              src: "/images/work/speedyfix/wireframe-5-escalate-notify.jpg",
              alt: "Annotated Figma Agent wireframes for Escalate Issue and Notify Customer modals",
            },
            {
              src: "/images/work/speedyfix/wireframe-6-schedule.jpg",
              alt: "Annotated Figma Agent Schedule wireframe showing resource overview, unscheduled jobs attention area, technician timeline, and inline assign popover",
            },
          ]}
        />
      </CaseStudySection>

      <CaseStudySection title="Building in Antigravity">
        <CaseStudyProse>
          From the validated wireframes, I built the live Next.js app in Antigravity — pairing a
          shadcn/ui token system (light/dark OKLCH status tokens) with Motion micro-interactions
          like sliding KPI numbers and smooth disclosures.
        </CaseStudyProse>
      </CaseStudySection>

      <CaseStudySection id="design-result" eyebrow="Design Result" title="Dashboard">
        <CaseStudyProse>
          Gives Daniel a morning overview with clickable KPIs, an At-Risk Jobs triage queue with
          inline actions, and live technician and bay status.
        </CaseStudyProse>
        <CaseStudyImage
          framed
          src="/images/work/speedyfix/dashboard.png"
          alt="SpeedyFix Dashboard displaying daily KPIs, At-risk Jobs triage queue, Technician Workload, and Service Bay Status"
        />
      </CaseStudySection>

      <CaseStudySection title="Jobs">
        <CaseStudyProse>
          A scannable work-order table with status tabs, multi-facet filters, and a slide-over
          detail sheet so managers never lose table context.
        </CaseStudyProse>
        <CaseStudyImage
          framed
          src="/images/work/speedyfix/jobs.png"
          alt="SpeedyFix Jobs management table with status tabs, multi-facet filters, and row actions"
        />
      </CaseStudySection>

      <CaseStudySection title="Assign Job Dialog">
        <CaseStudyProse>
          Built directly from interview insights — pairs a pinned job banner with technician
          capacity cards, disabled unavailable staff, and a Recommended skill match.
        </CaseStudyProse>
        <CaseStudyImage
          framed
          src="/images/work/speedyfix/assign-dialog.png"
          alt="SpeedyFix Assign Job Dialog showing Job Context Banner, technician availability cards with Recommended badge, service bay, and scheduled time"
        />
      </CaseStudySection>

      <CaseStudySection title="Schedule">
        <CaseStudyProse>
          An interactive 06:00–20:00 timeline with a live time indicator, Technician/Bay view
          toggle, collapsible unscheduled tray, and click-to-assign slot popover.
        </CaseStudyProse>
        <CaseStudyImage
          framed
          src="/images/work/speedyfix/schedule.png"
          alt="SpeedyFix Schedule hourly timeline with live time indicator, Technician/Bay toggle, and Unscheduled Jobs tray"
        />
      </CaseStudySection>

      <CaseStudySection id="reflection" title="Reflection">
        <CaseStudyProse>
          Pairing a real user interview with AI research, Figma Agent wireframes, and a live
          Antigravity build let me validate real layout density and interactions in the browser. AI
          speeds up execution, which makes human grounding, clear IA, and interaction craft even
          more important.
        </CaseStudyProse>
      </CaseStudySection>
    </CaseStudyShell>
  );
}

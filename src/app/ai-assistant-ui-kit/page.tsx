import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { Heading, Text } from "@/components/ui/typography";
import { Carousel } from "@/components/ui/carousel";
import {
  CaseStudyBullets,
  CaseStudyHeader,
  CaseStudyImage,
  CaseStudyProse,
  CaseStudySection,
  CaseStudyShell,
} from "@/components/case-study/case-study-layout";
import { LiveShowcaseEmbed } from "@/components/case-study/live-showcase-embed";

export const metadata: Metadata = {
  title: "Designing & Building an Interactive AI Assistant UI Kit",
  description:
    "An interactive AI assistant UI kit with 13 reusable components, light/dark themes, and clickable mock workflows.",
};

const SHOWCASE_URL = "https://ai-assistant-ui-kit.vercel.app/";

const processSteps = [
  {
    step: "01",
    title: "Design in Figma",
    description:
      "Created the core chat components and light/dark color styles for both full-page and side-panel views.",
  },
  {
    step: "02",
    title: "Build with assistant-ui",
    description:
      "Turned those designs into working React components powered by assistant-ui and clean CSS variables.",
  },
  {
    step: "03",
    title: "Add Mock Workflows",
    description:
      "Connected realistic treasury tasks using fake data so anyone can click through safely.",
  },
];

const componentTabs = [
  { name: "Input", detail: "Message box, voice, / and @ menus" },
  { name: "Chat Bubble", detail: "User and AI messages with live typing" },
  { name: "Thinking", detail: "Step-by-step progress and sources" },
  { name: "AI Feedback", detail: "Approve, deny, and payment cards" },
  { name: "AI Task", detail: "Todo lists and background agents" },
  { name: "Charts", detail: "Simple graphs inside the chat" },
  { name: "Data Table", detail: "Clean tables with page controls" },
  { name: "Chat History", detail: "Searchable list of past chats" },
  { name: "Artifact Viewer", detail: "Side-by-side docs and scripts" },
  { name: "Tool Call", detail: "Expandable logs for AI actions" },
  { name: "Code Block", detail: "Formatted code with one-click copy" },
  { name: "Controls", detail: "Mode switches and quick replies" },
  { name: "Notification", detail: "Errors, retries, and timeouts" },
];

const tokenTiers = [
  {
    tier: "Layer 1",
    title: "Base Colors",
    count: "269 tokens",
    description: "The raw color palette exported from Figma.",
  },
  {
    tier: "Layer 2",
    title: "Spacing & Corners",
    count: "9 spacing · 6 radius",
    description: "Shared sizes for gaps, padding, and rounded corners.",
  },
  {
    tier: "Layer 3",
    title: "Light & Dark Theme",
    count: "79 tokens",
    description: "Smart color roles that switch automatically in dark mode.",
  },
];

export default function AiAssistantUiKitPage() {
  return (
    <CaseStudyShell
      sections={[
        { id: "overview", label: "Overview" },
        { id: "result", label: "Result" },
        { id: "showcase", label: "Live Showcase" },
        { id: "demo", label: "Assistant Demo" },
        { id: "components", label: "Components" },
        { id: "tokens", label: "Tokens" },
        { id: "reflection", label: "Reflection" },
      ]}
    >
      <CaseStudyHeader
        title="Designing & Building an Interactive AI Assistant UI Kit"
        heroSrc="/images/work/ai-assistant-ui-kit/hero.jpg"
        heroAlt="AI Assistant UI Kit collage showing the Assistant Demo with EUR/USD cashflow chart alongside floating Todo List and Sub Agent Task cards"
        meta={[
          { label: "Stack", value: "Figma, Antigravity, React, Vite, Tailwind v4, assistant-ui" },
          { label: "Timeline", value: "2026 Dec" },
          {
            label: "Live Showcase",
            value: "AI Assistant UI Kit",
            href: SHOWCASE_URL,
          },
        ]}
      />

      <CaseStudySection id="overview" title="Background">
        <CaseStudyProse>
          While designing an AI assistant for a finance platform, static Figma screens were hard for
          engineers and stakeholders to picture in action. I built this interactive UI kit so anyone
          can click through real states — like thinking, approvals, and dark mode — using safe,
          sample data with no company branding.
        </CaseStudyProse>

        <div className="grid gap-4 md:grid-cols-3">
          {processSteps.map((item) => (
            <Card key={item.step} className="flex flex-col gap-3 p-5">
              <span className="font-serif text-[20px] leading-none text-muted tabular-nums">
                {item.step}
              </span>
              <Heading level="h5" as="h4" className="font-medium">
                {item.title}
              </Heading>
              <Text size="body-sm" tone="muted">
                {item.description}
              </Text>
            </Card>
          ))}
        </div>
      </CaseStudySection>

      <CaseStudySection id="result" title="Result">
        <CaseStudyBullets
          items={[
            "Connected Figma colors and spacing directly to code with 3 simple token layers (light & dark ready).",
            "Split the kit into 13 focused tabs — one component type per tab for quick review.",
            "Built a clickable demo covering full-page (760px) and side-panel (420px) chats, approvals, tasks, and documents.",
          ]}
        />
      </CaseStudySection>

      <CaseStudySection
        id="showcase"
        eyebrow="Interactive Preview"
        title="Try the Live Showcase"
      >
        <CaseStudyProse>
          Open the live site to try each workflow, switch between full and panel views, browse all
          13 components, and toggle dark mode.
        </CaseStudyProse>
        <LiveShowcaseEmbed
          url={SHOWCASE_URL}
          previewSrc="/images/work/ai-assistant-ui-kit/demo-full-760.jpg"
          previewAlt="AI Assistant Demo in Full 760px mode with preset workflow buttons, inline cashflow chart, and Todo List"
        />
      </CaseStudySection>

      <CaseStudySection id="demo" eyebrow="Assistant Demo" title="Interactive Workflows">
        <CaseStudyProse>
          Pick any quick preset at the top — like FX Analysis, Payment Confirmation, Approvals, or
          Document View — to jump straight into a real assistant scenario.
        </CaseStudyProse>
        <Carousel
          framed
          autoPlayMs={5500}
          slides={[
            {
              src: "/images/work/ai-assistant-ui-kit/demo-welcome.jpg",
              alt: "Assistant Demo welcome screen with Full 760px and Panel 420px toggles, preset flows, and starter prompts",
            },
            {
              src: "/images/work/ai-assistant-ui-kit/demo-chart.jpg",
              alt: "Streaming FX Hedge Analysis response featuring an inline EUR/USD cashflow peak bar chart, context chips, and Todo List progress",
            },
            {
              src: "/images/work/ai-assistant-ui-kit/demo-artifact-approval.jpg",
              alt: "Split-view workspace pairing an Approve Limit card (Deny / Accept) with a right-hand Markdown Artifact Viewer",
            },
          ]}
        />
      </CaseStudySection>

      <CaseStudySection title="Full (760px) &amp; Panel (420px) Modes">
        <CaseStudyProse>
          The same assistant works both as a full-page workspace (760px) and as a slim side panel
          (420px), keeping key actions easy to reach in either size.
        </CaseStudyProse>
        <Carousel
          framed
          aspectClass="aspect-[3/2]"
          autoPlayMs={5500}
          slides={[
            {
              src: "/images/work/ai-assistant-ui-kit/demo-full-760.jpg",
              alt: "Full 760px Assistant Demo layout showing FX Hedge Analysis, inline EUR/USD cashflow chart, context chips, and Todo List",
            },
            {
              src: "/images/work/ai-assistant-ui-kit/demo-panel-mode.jpg",
              alt: "Compact 420px Panel mode displaying the Approve Limit card, suggested follow-up, context chips, and input composer",
            },
          ]}
        />
      </CaseStudySection>

      <CaseStudySection id="components" eyebrow="Component Architecture" title="13 Focused Sub-Tabs">
        <CaseStudyProse>
          Each component gets its own tab so engineers and designers can inspect states one piece at
          a time, without scrolling through one huge page.
        </CaseStudyProse>

        <Carousel
          framed
          autoPlayMs={5500}
          slides={[
            {
              src: "/images/work/ai-assistant-ui-kit/component-thinking.jpg",
              alt: "Thinking component tab showing expanded steps with done, in-progress, and failed states, web sources, and reviewed files",
            },
            {
              src: "/images/work/ai-assistant-ui-kit/component-ai-feedback.jpg",
              alt: "AI Feedback component tab showing Confirm Payment Card with SVG countdown ring, exchange rate details, and Deny/Confirm actions",
            },
            {
              src: "/images/work/ai-assistant-ui-kit/component-data-table.jpg",
              alt: "Data Table component tab showing FX Market Snapshot table with positive/negative 24h deltas and pagination controls",
            },
            {
              src: "/images/work/ai-assistant-ui-kit/component-ai-task.jpg",
              alt: "AI Task component tab showing collapsed and expanded Todo List states alongside Sub Agent Task tabs and monospace logs",
            },
          ]}
        />

        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          {componentTabs.map((item, i) => (
            <Card key={item.name} className="flex flex-col gap-1 p-4">
              <div className="flex items-baseline justify-between gap-2">
                <span className="type-body-sm font-medium text-heading">{item.name}</span>
                <span className="type-caption text-muted tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="type-caption text-muted">{item.detail}</p>
            </Card>
          ))}
        </div>
      </CaseStudySection>

      <CaseStudySection id="tokens" eyebrow="Design Tokens" title="Simple 3-Layer Tokens">
        <CaseStudyProse>
          Every color, gap, and corner comes from Figma exports organized in 3 layers. Light and
          dark modes stay in sync, and every token can be copied with one click.
        </CaseStudyProse>

        <div className="grid gap-4 md:grid-cols-3">
          {tokenTiers.map((tier) => (
            <Card key={tier.tier} className="flex flex-col gap-2 p-5">
              <span className="type-caption text-muted">{tier.tier}</span>
              <Heading level="h5" as="h4" className="font-medium">
                {tier.title}
              </Heading>
              <span className="type-tag text-heading tabular-nums">{tier.count}</span>
              <Text size="body-sm" tone="muted">
                {tier.description}
              </Text>
            </Card>
          ))}
        </div>

        <CaseStudyImage
          framed
          src="/images/work/ai-assistant-ui-kit/tokens-semantic.jpg"
          alt="Semantic tokens table displaying 79 light and dark color swatches alongside copyable --sys-* CSS custom properties"
        />
      </CaseStudySection>

      <CaseStudySection id="reflection" title="Reflection">
        <CaseStudyProse>
          Designers today are no longer limited to Figma. Using vibe coding and AI agents to turn my
          components into a live site sped up my process without lowering design quality — and made
          the work much easier for stakeholders and developers to explore and align on.
        </CaseStudyProse>
      </CaseStudySection>
    </CaseStudyShell>
  );
}

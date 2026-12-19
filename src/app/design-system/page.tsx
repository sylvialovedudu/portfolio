import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Heading, Text, Eyebrow } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { Tag, TagList } from "@/components/ui/tag";
import { Card } from "@/components/ui/card";
import { Keycap, KeycapWord } from "@/components/ui/keycap";
import { SectionHeader } from "@/components/ui/section";
import { MetaRow } from "@/components/ui/meta-row";
import { CursorPill } from "@/components/ui/cursor-pill";
import { ImpactCard } from "@/components/ui/impact-card";
import { WorkCard } from "@/components/ui/work-card";
import { DevicesIcon, PeopleIcon, TimerIcon } from "@/components/ui/accent-icons";
import { ArrowUpRightIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Design System",
  robots: { index: false },
};

const neutrals = [
  ["paper-50", "#f8f7f7"],
  ["paper-100", "#f3f1ee", "bg"],
  ["paper-200", "#ebe9e6", "surface"],
  ["paper-300", "#e1ded9", "surface-hover"],
  ["white", "#ffffff", "surface-raised"],
];
const inks = [
  ["ink-900", "#111827"],
  ["ink-800", "#1f2937", "heading"],
  ["ink-700", "#374151"],
  ["ink-600", "#4b5563", "body"],
  ["ink-500", "#6b7280"],
  ["ink-400", "#7a8c93", "muted"],
  ["ink-300", "#9ca3af", "subtle"],
  ["ink-200", "#d1d5db", "border-strong"],
  ["ink-100", "#e5e7eb", "border"],
];
const accentList = [
  ["coral", "#ff4b53"],
  ["orange", "#ff8839"],
  ["yellow", "#edc41a"],
  ["blue", "#65b9ff"],
  ["purple", "#a38bff"],
  ["green", "#29cc6a"],
  ["coral-tint", "#fcebef"],
  ["orange-tint", "#fdeee3"],
  ["blue-tint", "#e8f3fd"],
  ["purple-tint", "#f4edff"],
];

const typeRoles = [
  { cls: "type-display", name: "Display / H1", font: "Libre Caslon Text 400 · 1.25", sizes: "40 / 30", sample: "I design products that feel simple" },
  { cls: "type-h2", name: "Heading / H2", font: "Libre Caslon Text 400 · 1.25", sizes: "28 / 22", sample: "My Impact & Outcomes" },
  { cls: "type-h3", name: "Title / H3", font: "Public Sans 500 · 1.3", sizes: "22 / 18", sample: "Streamlining Workflow Management" },
  { cls: "type-h5", name: "Subtitle / H5", font: "Public Sans 500 · 1.35", sizes: "17 / 15", sample: "Reduction in Operational Handling Time" },
  { cls: "type-h6", name: "Group Label / H6", font: "Public Sans 500 · 1.25", sizes: "15 / 13", sample: "Focus Interview" },
  { cls: "type-body", name: "Paragraph", font: "Public Sans 400 · 1.65", sizes: "16 / 14", sample: "Great design is a balancing act. Here’s how I connect empathy, strategy, and systems to craft thoughtful products." },
  { cls: "type-body-sm", name: "Secondary Body", font: "Public Sans 400 · 1.55", sizes: "14 / 13", sample: "Currently designing a complex B2B finance platform and playing with AI" },
  { cls: "type-tag", name: "Tag / Nav / Rail", font: "Public Sans 400–500 · 1.2", sizes: "13 / 12", sample: "SaaS platform" },
  { cls: "type-caption", name: "Caption", font: "Public Sans 500 · 1.3", sizes: "12 / 11", sample: "Click or tap an item to explore" },
];

const radii = [
  ["sm", "8px", "rounded-sm", "Keycaps, image tiles"],
  ["md", "12px", "rounded-md", "Cards"],
  ["lg", "24px", "rounded-lg", "Case-study hero images"],
  ["pill", "999px", "rounded-pill", "Tags, buttons, cursor pill"],
];

const spacing = [1, 2, 3, 4, 6, 8, 10, 12, 16, 20, 32];

const motion = [
  ["--ease-out", "cubic-bezier(0.23, 1, 0.32, 1)", "Enter, press, hover feedback"],
  ["--ease-in-out", "cubic-bezier(0.77, 0, 0.175, 1)", "On-screen movement"],
  ["--duration-press", "160ms", "Button / keycap press"],
  ["--duration-fast", "200ms", "Hover color, menu open"],
  ["--duration-base", "300ms", "Reveals"],
  ["--duration-slow", "500ms", "Image zoom, page-level"],
];

export default function DesignSystemPage() {
  return (
    <div className="container-content flex flex-col gap-24 py-16">
      <header className="flex flex-col gap-4">
        <Eyebrow>Sylvia Leung Portfolio</Eyebrow>
        <Heading level="display">Design System</Heading>
        <Text className="max-w-[40rem]">
          Tokens and components extracted from the Framer site. Warm paper surfaces, cool ink text, a classic serif
          for headlines, and keycap accents as the playful signature.
        </Text>
      </header>

      {/* COLOR */}
      <Block title="Color" note="Primitives are named by hue; components use semantic names (bg, surface, heading, body, muted, border).">
        <SwatchGroup label="Paper (surfaces)" items={neutrals} />
        <SwatchGroup label="Ink (text & borders)" items={inks} />
        <SwatchGroup label="Keycap accents" items={accentList} />
      </Block>

      {/* TYPOGRAPHY */}
      <Block title="Typography" note="Sizes shown as desktop ≥1200 / tablet ≥810 / mobile. Resize the window to see them change. Use the type-* classes, never raw sizes.">
        <div className="flex flex-col divide-y divide-border">
          {typeRoles.map((r) => (
            <div key={r.cls} className="grid gap-3 py-6 md:grid-cols-[12rem_1fr] md:gap-8">
              <div className="flex flex-col gap-1">
                <code className="type-tag text-heading">.{r.cls}</code>
                <span className="type-caption">{r.name}</span>
                <span className="type-caption">{r.font}</span>
                <span className="type-caption">{r.sizes}px</span>
              </div>
              <p className={r.cls}>{r.sample}</p>
            </div>
          ))}
        </div>
      </Block>

      {/* LAYOUT */}
      <Block title="Layout & Spacing" note="4px base unit. Content column is 1080px; gallery 1400px; full-bleed showcase 1440px. Breakpoints: md 810px, lg 1200px.">
        <div className="flex flex-col gap-3">
          {spacing.map((s) => (
            <div key={s} className="flex items-center gap-4">
              <code className="type-caption w-20">p-{s} · {s * 4}px</code>
              <div className="h-3 rounded-[2px] bg-purple" style={{ width: s * 4 }} />
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            ["container-content", "1080px", "All text pages"],
            ["container-wide", "1400px", "Lemonhead gallery"],
            ["max-w-bleed", "1440px", "Showcase images"],
          ].map(([c, w, u]) => (
            <Card key={c} className="flex flex-col gap-1 p-4">
              <code className="type-tag text-heading">.{c}</code>
              <span className="type-caption">{w} · {u}</span>
            </Card>
          ))}
        </div>
      </Block>

      {/* RADIUS */}
      <Block title="Radius">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {radii.map(([n, v, cls, use]) => (
            <div key={n} className="flex flex-col gap-3">
              <div className={`h-24 border border-border-strong bg-surface ${cls}`} />
              <div className="flex flex-col gap-0.5">
                <code className="type-tag text-heading">{cls} · {v}</code>
                <span className="type-caption">{use}</span>
              </div>
            </div>
          ))}
        </div>
      </Block>

      {/* MOTION */}
      <Block title="Motion" note="Strong ease-out for anything responding to the user. UI stays under 300ms. Hover effects only on fine pointers; all movement respects prefers-reduced-motion.">
        <div className="flex flex-col divide-y divide-border">
          {motion.map(([t, v, u]) => (
            <div key={t} className="grid gap-1 py-3 md:grid-cols-[12rem_18rem_1fr]">
              <code className="type-tag text-heading">{t}</code>
              <code className="type-caption">{v}</code>
              <span className="type-body-sm">{u}</span>
            </div>
          ))}
        </div>
      </Block>

      {/* COMPONENTS */}
      <Block title="Buttons">
        <Row>
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="secondary" href="https://issuu.com/tarilib/docs/tari-sp.196" icon={<ArrowUpRightIcon size={16} />}>
            View Ebook
          </Button>
          <Button size="sm">Small</Button>
          <Button variant="link" href="/ai-mission">View project</Button>
        </Row>
      </Block>

      <Block title="Tags">
        <Row>
          <Tag>Saas platform</Tag>
          <TagList tags={["Personalisation", "All Device", "Design System"]} />
        </Row>
      </Block>

      <Block title="Keycaps" note="Brand signature. Hover and press a cap — the lip compresses with a pure transform, no layout shift.">
        <Row>
          <Keycap size="sm">→</Keycap>
          <Keycap accent="coral">S</Keycap>
          <Keycap accent="orange">H</Keycap>
          <Keycap accent="yellow">A</Keycap>
          <Keycap accent="blue">P</Keycap>
          <Keycap accent="purple">E</Keycap>
          <Keycap accent="green" size="lg" pressable>
            ✓
          </Keycap>
        </Row>
        <div className="mt-8 flex flex-col items-start gap-3">
          <KeycapWord word="SHAPE" colors={["coral", "coral", "orange", "yellow", "yellow"]} size="md" />
          <KeycapWord word="OF ME" colors={["blue", "blue", "blue", "purple", "purple"]} size="md" />
        </div>
      </Block>

      <Block title="Section header">
        <SectionHeader
          title="My Impact & Outcomes"
          subtitle="Key metrics and featured enterprise solutions delivered across product platforms and complex user workflows."
        />
      </Block>

      <Block title="Impact cards">
        <div className="grid gap-4 md:grid-cols-3">
          <ImpactCard icon={<TimerIcon />} title="Reduction in Operational Handling Time" href="/ai-mission" />
          <ImpactCard icon={<DevicesIcon />} title="70 % Satisfaction of App Revamp" href="/ai-slot" />
          <ImpactCard icon={<PeopleIcon />} title="Increased Engagement via Personalisation" href="/game" />
        </div>
      </Block>

      <Block title="Work card">
        <div className="flex flex-col gap-4">
          <WorkCard
            index={1}
            total={5}
            title="Streamlining Workflow Management for Treasury Operations"
            tags={["Saas platform", "AI product"]}
            image="/images/work/ai-mission-cover.jpg"
            href="/ai-mission"
          />
        </div>
      </Block>

      <Block title="Case study meta">
        <MetaRow
          items={[
            { label: "Role", value: "User interview, mockup flow, Prototype" },
            { label: "Team", value: "Product manager, Sales, Operation, Compliance" },
            { label: "Timeline", value: "2025 Oct -Nov" },
          ]}
        />
      </Block>

      <Block title="Cursor pill">
        <Card className="flex h-32 items-center justify-center">
          <CursorPill />
        </Card>
      </Block>
    </div>
  );
}

function Block({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-2 border-b border-border-strong pb-4">
        <Heading level="h2">{title}</Heading>
        {note && <Text size="body-sm" tone="muted" className="max-w-[44rem]">{note}</Text>}
      </div>
      {children}
    </section>
  );
}

function Row({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center gap-4">{children}</div>;
}

function SwatchGroup({ label, items }: { label: string; items: string[][] }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="type-h6">{label}</h3>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {items.map(([name, hex, role]) => (
          <div key={name} className="overflow-hidden rounded-md border border-border bg-white">
            <div className="h-16" style={{ background: hex }} />
            <div className="flex flex-col gap-0.5 p-3">
              <code className="type-tag text-heading">{name}</code>
              <code className="type-caption">{hex}</code>
              {role && <span className="type-caption text-purple">→ {role}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

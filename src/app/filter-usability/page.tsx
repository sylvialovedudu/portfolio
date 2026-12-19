import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { Heading, Text } from "@/components/ui/typography";
import {
  CaseStudyBullets,
  CaseStudyHeader,
  CaseStudyImage,
  CaseStudyProse,
  CaseStudySection,
  CaseStudyShell,
} from "@/components/case-study/case-study-layout";

export const metadata: Metadata = {
  title: "Optimizing E-Commerce Discovery Through Filter Usability Testing",
  description:
    "Maze usability testing and user interviews comparing category-based vs. tag-based e-commerce product filters.",
};

const mazeMetrics = [
  { label: "Avg. Duration", f1: "29.9s", f2: "44.8s" },
  { label: "Misclick Rate", f1: "64.1%", f2: "31.3%" },
  { label: "Success Rate", f1: "42.9%", f2: "50.0%" },
  { label: "Avg. Time on Screen", f1: "13.1s", f2: "8.3s" },
];

const interviews = [
  {
    name: "Interviewee A",
    notes: [
      'Prefers Filter 2 because they often select "new products" when shopping online.',
      "Familiar and comfortable with this filtering method.",
    ],
  },
  {
    name: "Interviewee B",
    notes: [
      "Considers both filters useful in different contexts.",
      "Filter 1: Preferred when they know exactly what they want to buy.",
      "Filter 2: Ideal for browsing without a specific purpose.",
    ],
  },
  {
    name: "Interviewee C",
    notes: [
      'Logical preference aligns with Filter 1, as they usually think by "sweets first" and then "new products."',
      "Views Filter 1 as closer to their mental model.",
    ],
  },
  {
    name: "Interviewee D",
    notes: [
      'Prefers Filter 2 for its ability to display popular options (e.g., "new products") prominently at the top.',
    ],
  },
];

export default function FilterUsabilityPage() {
  return (
    <CaseStudyShell
      sections={[
        { id: "overview", label: "Overview" },
        { id: "filter-types", label: "Filter Types" },
        { id: "task", label: "Task & Prototype" },
        { id: "results", label: "Maze Results" },
        { id: "feedback", label: "Feedback" },
        { id: "conclusion", label: "Conclusion" },
        { id: "reflection", label: "Reflection" },
      ]}
    >
      <CaseStudyHeader
        title="Optimizing E-Commerce Discovery Through Filter Usability Testing"
        heroSrc="/images/media/fLj3iKqjdfpSFdfRPEPek6d0Z78.png"
        heroAlt="Comparison of two e-commerce filter UI patterns"
        meta={[
          { label: "Role", value: "Usability testing" },
          { label: "Team", value: "Self project" },
          { label: "Timeline", value: "2024" },
        ]}
      />

      <CaseStudySection id="overview" title="Background">
        <CaseStudyProse>
          {`When examining the most critical components of Product Listing Pages, I wanted to start with one of the most impactful elements: FILTERS.

Filters help users navigate extensive product catalogs by narrowing down options to match their needs — letting shoppers find specific items quickly without browsing through irrelevant results.`}
        </CaseStudyProse>
      </CaseStudySection>

      <CaseStudySection title="Overview of the Case Study">
        <CaseStudyProse>
          This case study explores and compares two filter methods in depth to identify best
          practices and uncover actionable UX insights — understanding which approach delivers a
          better experience and why.
        </CaseStudyProse>
      </CaseStudySection>

      <CaseStudySection id="filter-types" title="Filter Types">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="flex flex-col gap-3">
            <CaseStudyImage
              src="/images/media/j12gehXHPhsbnZ0O1FhcxP7DhKo.png"
              alt="Filter 1 example showing top-level filter categories"
            />
            <Heading level="h5" as="h4" className="font-medium">
              Filter 1: Show Filter Categories
            </Heading>
            <Text size="body-sm">
              Users first select a filter category and then choose specific options to narrow down
              the list. Widely used across e-commerce, product catalogs, and food delivery apps.
            </Text>
          </div>

          <div className="flex flex-col gap-3">
            <CaseStudyImage
              src="/images/media/sCapATKsrHotuX1ucjfcUSfbmEM.png"
              alt="Filter 2 example showing popular filter options directly at the top"
            />
            <Heading level="h5" as="h4" className="font-medium">
              Filter 2: Show Filter Options
            </Heading>
            <Text size="body-sm">
              Hot search tags are placed directly at the top so users can quickly filter the
              content below. Common in food delivery and discovery-heavy e-commerce apps.
            </Text>
          </div>
        </div>
      </CaseStudySection>

      <CaseStudySection title="Objective & Methodology">
        <CaseStudyProse>
          Determine which filter method provides a better experience in ease of use, efficiency, and
          satisfaction.
        </CaseStudyProse>
        <CaseStudyBullets
          items={[
            "Usability testing using Maze to measure task performance.",
            "User interviews to collect qualitative feedback on both filter patterns.",
          ]}
        />
      </CaseStudySection>

      <CaseStudySection id="task" title="Prototype & Task Given">
        <CaseStudyProse>
          Participants completed two tests, both asking them to find &ldquo;new candy products&rdquo;
          (糖果類的新品):
        </CaseStudyProse>
        <CaseStudyBullets
          items={[
            "Filter 1: Navigate through the categories “Type” (類型) and “Features” (特色) to filter the content.",
            "Filter 2: Tap “New Products” (新品) from the top row, then open the filter sheet to select “Candy” (糖果).",
          ]}
        />
        <div className="grid gap-4 md:grid-cols-2">
          <CaseStudyImage
            src="/images/media/UFGfVYgjVhwwiV39RpJGeImnIM.png"
            alt="Maze usability test setup for Filter 1"
          />
          <CaseStudyImage
            src="/images/media/vgm9coswtrWiQOdl0Stb0qReZA4.png"
            alt="Maze usability test setup for Filter 2"
          />
        </div>
        <div className="mx-auto grid max-w-[36rem] grid-cols-2 gap-6">
          <CaseStudyImage
            src="/images/media/UbEeLsTXnyomOrZLtWbLbfUCA.png"
            alt="Mobile prototype screen for Filter 1"
          />
          <CaseStudyImage
            src="/images/media/F54Pl6Q6pBb5hHBetk7N3b1yVs.png"
            alt="Mobile prototype screen for Filter 2"
          />
        </div>
      </CaseStudySection>

      <CaseStudySection id="results" eyebrow="Result" title="Overview from Maze">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {mazeMetrics.map((m) => (
            <Card key={m.label} className="flex flex-col gap-3 p-5">
              <p className="type-caption">{m.label}</p>
              <div className="flex flex-col gap-1">
                <p className="type-body-sm text-heading">
                  <span className="text-muted">Filter 1:</span> {m.f1}
                </p>
                <p className="type-body-sm text-heading">
                  <span className="text-muted">Filter 2:</span> {m.f2}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </CaseStudySection>

      <CaseStudySection title="Expected Path Analysis">
        <CaseStudyProse>
          {`Success percentage indicates participants who moved to the next expected screen.

Filter 2 demonstrated a higher success rate for selecting the first option, as users could directly tap "New Products" (新品) at the top of the interface.

In contrast, Filter 1 achieved a 100% success rate for selecting the second option, since "Candy" (糖果) wasn't visible in Filter 2's top row. Users who succeeded on the first step in Filter 1 intuitively completed the second step.`}
        </CaseStudyProse>
        <div className="grid gap-4 md:grid-cols-3">
          <CaseStudyImage
            src="/images/media/Dqs1bely1P7aipH9O8IqDcribDA.jpg"
            alt="Maze click heatmap for Filter 1"
          />
          <CaseStudyImage
            src="/images/media/ukMbDQrsm1EA2QLc2Fr6x4dNang.jpg"
            alt="Maze click heatmap for Filter 2"
          />
          <CaseStudyImage
            src="/images/media/8KgDaa8juuL7Mr1W0si85IbPI.jpg"
            alt="Maze path completion breakdown chart"
          />
        </div>
      </CaseStudySection>

      <CaseStudySection id="feedback" title="Interview Feedback">
        <CaseStudyProse>
          I asked 4 interviewees which filter method felt more convenient for them:
        </CaseStudyProse>
        <div className="grid gap-4 md:grid-cols-2">
          {interviews.map((person) => (
            <Card key={person.name} className="flex flex-col gap-3 p-5">
              <Heading level="h5" as="h4" className="font-medium">
                {person.name}
              </Heading>
              <ul className="flex flex-col gap-1.5">
                {person.notes.map((n) => (
                  <li key={n} className="type-body-sm flex items-start gap-2">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-ink-500" aria-hidden />
                    <span>{n}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </CaseStudySection>

      <CaseStudySection id="conclusion" title="Conclusion">
        <CaseStudyBullets
          items={[
            'Filter 2 feels intuitive and familiar to users accustomed to seeing "new products" as a primary option, though each pattern shines in different scenarios.',
            "Filter 1 is better for structured, purposeful browsing focused on efficiency and accuracy.",
            "Filter 2 is better for casual browsing and highlighting popular or trending items.",
          ]}
        />
        <div className="grid gap-4 md:grid-cols-2">
          <CaseStudyImage
            src="/images/media/ZkzJCyfdWvNb3YN8WO4eX5Ofnuo.png"
            alt="Filter 1 best-use scenario diagram"
          />
          <CaseStudyImage
            src="/images/media/sWSw2FIwj2ANVaZl1jM69KI4is.png"
            alt="Filter 2 best-use scenario diagram"
          />
        </div>
      </CaseStudySection>

      <CaseStudySection title="Recommendation">
        <CaseStudyBullets
          items={[
            "Combine both filters into a hybrid solution.",
            'Place popular search options or high-priority tags such as "New Products" or "Hot Products" prominently at the top, while keeping a structured category filter system alongside it to support both casual and purposeful browsing.',
          ]}
        />
        <CaseStudyImage
          src="/images/media/fu0TptXn0e4rdCEj0zeBhKyMrNs.png"
          alt="Hybrid e-commerce filter UI recommendation combining quick tags and structured categories"
        />
      </CaseStudySection>

      <CaseStudySection id="reflection" title="Reflection">
        <CaseStudyProse>
          {`Designers often need to determine which UI pattern best serves users and justify that choice to stakeholders. In workplace settings, usability testing is frequently skipped due to time and resource constraints, so I was excited to run this head-to-head filter comparison.

This project also gave me hands-on practice with Maze — sharpening my skills in structuring, running, and evaluating rapid usability tests so I can bring lightweight testing into fast-paced product teams.`}
        </CaseStudyProse>
      </CaseStudySection>
    </CaseStudyShell>
  );
}

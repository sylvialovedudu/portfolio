import type { Metadata } from "next";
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
  title: "Redesigning a Gaming Platform from 0 to 1",
  description:
    "End-to-end UX/UI redesign and design system for a 2.0 sportsbook and casino mobile app achieving over 70% user satisfaction.",
};

const principles = [
  {
    title: "Consistency",
    copy: "To support scalability, I defined core elements — colors, font families, sizes, and spacing — to apply across common UI components.",
    src: "/images/media/6mFADj7I8aIKk4gZKg11z6BwUck.png",
    alt: "Design system color, typography, and component consistency tokens",
  },
  {
    title: "Localisation",
    copy: "The target market of the product is mainland China. I ensured that color, wording, and formatting were culturally appropriate.",
    src: "/images/media/IhXNh0V27ux3tL5Mrm98zIAwPaI.png",
    alt: "Localized UI conventions tailored for mainland China users",
  },
  {
    title: "Delightful Experiences",
    copy: "I created illustrations and characters to build emotional connections that evoke positive feelings and foster user satisfaction.",
    src: "/images/media/CeU2011XTgeWiBy8CtQrrFXyvUg.png",
    alt: "Custom character illustrations designed for app delight",
  },
];

export default function GamePage() {
  return (
    <CaseStudyShell
      sections={[
        { id: "overview", label: "Overview" },
        { id: "result", label: "Result" },
        { id: "ux-audit", label: "UX Audit" },
        { id: "principles", label: "Design Principles" },
        { id: "workflow", label: "Workflow" },
        { id: "features", label: "Key Features" },
        { id: "survey", label: "Survey Feedback" },
        { id: "reflection", label: "Reflection" },
      ]}
    >
      <CaseStudyHeader
        title="Redesigning a Gaming Platform from 0 to 1"
        heroSrc="/images/media/deyk2QuPYDEuahZ0va0AF4QhKmc.png"
        heroAlt="Redesigned 2.0 gaming mobile app interface"
        meta={[
          { label: "Role", value: "Mockup flow, prototype, design system" },
          { label: "Team", value: "Product Manager, Sales, Operations, Compliance" },
          { label: "Timeline", value: "2021 – 2022" },
        ]}
      />

      <CaseStudySection id="overview" title="Background">
        <CaseStudyProse>
          The online gambling company offers sportsbooks and online casinos through an app that had
          existed for over a decade and required a full redesign. I worked closely with the PO,
          marketing, researcher, and engineers, and was responsible for the end-to-end UX and UI
          design — from defining the problem to delivering the final visual artifacts. Our team aimed
          to build a 2.0 app bringing a brand-new visual identity, structure, and experience for
          members.
        </CaseStudyProse>
      </CaseStudySection>

      <CaseStudySection id="result" title="Result">
        <CaseStudyBullets
          items={[
            "Over 70% user satisfaction rate for overall UI and money management in post-launch surveys.",
            "Simplified core monetary journeys, giving users seamless control over their financial activities.",
            'Boosted user engagement and sense of ownership by designing the "My" feature with personalized recommendations.',
          ]}
        />
      </CaseStudySection>

      <CaseStudySection id="ux-audit" title="UX Audit">
        <CaseStudyProse>
          UX audits are like health checkups for apps to ensure users can easily access content,
          complete tasks, and find information. I analyzed all pages and identified UX problems based
          on Jakob Nielsen&apos;s 10 Usability Heuristics.
        </CaseStudyProse>
        <CaseStudyImage
          src="/images/media/rz99vZnkDPerZAiKWL1AwpKjI8.png"
          alt="Heuristic UX audit findings across existing app screens"
        />
      </CaseStudySection>

      <CaseStudySection title="Competitor Survey">
        <CaseStudyProse>
          Studying the user experience of our competitors provided insights from both their successes
          and mistakes, helping pinpoint areas for improvement within our own product. For example,
          we observed that competitors strategically positioned the game category tab on the left
          side of the home page, enabling quick game switching in just a few taps.
        </CaseStudyProse>
        <CaseStudyImage
          src="/images/media/a9030Y6T2raVL9cf2zygKoZlG0.png"
          alt="Competitor navigation and layout benchmark"
        />
      </CaseStudySection>

      <CaseStudySection title="Design Goal">
        <CaseStudyBullets
          items={[
            "Improve the UI/visual design and show more structured information to enhance the gaming and banking journeys.",
            "Personalize self-related content so members receive relevant information, increasing engagement with the app.",
          ]}
        />
      </CaseStudySection>

      <CaseStudySection id="principles" title="Design Principles">
        <CaseStudyProse>
          The following principles guided my decisions while designing the brand-new app.
        </CaseStudyProse>
        <div className="grid gap-6 md:grid-cols-3">
          {principles.map((p) => (
            <div key={p.title} className="flex flex-col gap-3">
              <CaseStudyImage src={p.src} alt={p.alt} />
              <Heading level="h5" as="h4" className="font-medium">
                {p.title}
              </Heading>
              <Text size="body-sm">{p.copy}</Text>
            </div>
          ))}
        </div>
      </CaseStudySection>

      <CaseStudySection id="workflow" title="Workflow">
        <CaseStudyProse>
          {`The following outlines the workflow for the entire redesign process, encompassing three main stages: planning, development, and post-launch.

As a UI/UX designer, I collaborated closely with all team members throughout each phase. During planning, I brainstormed design solutions based on research findings and created comprehensive UI flow documents detailing visual and interaction elements. In development, I conducted design QA checks to ensure all visuals aligned with expectations. Following launch, I generated enhancement ideas to optimize future iterations of the app.`}
        </CaseStudyProse>
        <CaseStudyImage
          src="/images/media/NCXWI9X8choOYePvi9RPHPIrfI.png"
          alt="Three-stage redesign workflow across planning, development, and post-launch"
        />
      </CaseStudySection>

      <CaseStudySection id="features" title="Bank-Related Function Centralisation">
        <CaseStudyProse>
          The banking feature is one of the most crucial journeys in the app, enabling members to
          deposit and withdraw money directly. Previously, deposit, withdrawal, and transaction
          records were scattered across separate pages. To streamline these functions, we introduced
          a centralized &ldquo;Bank&rdquo; hub giving members convenient access to all financial
          activities in one place.
        </CaseStudyProse>
        <CaseStudyImage
          src="/images/media/Yq6c59GOebI2j18RCjjPgqdpGo.png"
          alt="Centralized Bank page uniting deposit, withdrawal, and transaction records"
        />
      </CaseStudySection>

      <CaseStudySection title="Light Mode and Dark Mode">
        <CaseStudyProse>
          To give members full control over comfort in different environments, we supported both
          light and dark modes across the entire interface.
        </CaseStudyProse>
        <CaseStudyImage
          src="/images/media/lBI9d1kgSTBcPRE4cw2KiSnu6F4.png"
          alt="Side-by-side comparison of Light Mode and Dark Mode UI"
        />
      </CaseStudySection>

      <CaseStudySection title="Personalized Content">
        <CaseStudyProse>
          Personalization delivers game recommendations tailored to each player&apos;s preferences.
          The &ldquo;My&rdquo; page brings together hot events, mini-games, instant notifications,
          and preferred promotions, giving members a stronger sense of ownership and belonging.
        </CaseStudyProse>
        <CaseStudyImage
          src="/images/media/zrzjqbHYC3JL3M8Vn4tifPBUXrY.png"
          alt="Personalized My page featuring events, notifications, and game recommendations"
        />
      </CaseStudySection>

      <CaseStudySection id="survey" title="Survey Feedback">
        <CaseStudyProse>
          The following survey report was compiled by an in-house researcher. Following the initial
          launch of the 2.0 app, over 70% of users expressed satisfaction or high satisfaction with
          the user interface and money management functions. Remaining concerns focused on
          performance lag, vendor webview display, and legal compliance items.
        </CaseStudyProse>
        <div className="grid gap-4 md:grid-cols-2">
          <CaseStudyImage
            src="/images/media/1q6pvN2N58KORKiTSGS9ycIO4.png"
            alt="Post-launch user satisfaction survey chart for UI design"
          />
          <CaseStudyImage
            src="/images/media/ADSw4vEzWYG0wPfzfMPxtRTm5GA.png"
            alt="Post-launch user satisfaction survey chart for money management"
          />
        </div>
      </CaseStudySection>

      <CaseStudySection id="reflection" title="Reflection">
        <CaseStudyProse>
          {`It was a productive year working with a well-organized team of researchers, project managers, developers, and QA professionals. Even while delivering a strong product, we still faced constraints — for example, some ideas couldn't be implemented due to lack of API support.

Through this intensive design workflow, I honed my craft, became more adept at generating pragmatic solutions, deepened my industry knowledge, and strengthened my cross-functional communication.`}
        </CaseStudyProse>
      </CaseStudySection>
    </CaseStudyShell>
  );
}

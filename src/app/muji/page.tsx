import type { Metadata } from "next";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import {
  CaseStudyBullets,
  CaseStudyHeader,
  CaseStudyImage,
  CaseStudyProse,
  CaseStudySection,
  CaseStudyShell,
} from "@/components/case-study/case-study-layout";

export const metadata: Metadata = {
  title: "Rearchitecting the E-Commerce Experience for MUJI Passport",
  description:
    "UX research and information architecture redesign for the MUJI Passport mobile app covering discovery, product search, inventory lookup, and purchase records.",
};

const prototypeLinks = [
  {
    label: "Figma Prototype",
    href: "https://www.figma.com/proto/CE0tJiy1Tzq2L2yRQB1siO/Muji-redesign?node-id=0-1&p=f&viewport=42%2C259%2C0.06&t=nKMzMncRIZ7KbhBD-0&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A34&show-proto-sidebar=1",
    src: "/images/media/S7SxkdP1zsBosPyTIY5DeKE1c.png",
    alt: "Interactive Figma prototype for MUJI Passport redesign",
  },
  {
    label: "Whimsical Mockup Flow",
    href: "https://whimsical.com/muji-redesign-mock-up-flow-Mukpgr5FYGm5MmVn4TZ97C",
    src: "/images/media/MMzZx1yA3kJurdJBK8mntWj0I.png",
    alt: "Whimsical user flow diagram for MUJI Passport redesign",
  },
];

export default function MujiPage() {
  return (
    <CaseStudyShell
      sections={[
        { id: "overview", label: "Overview" },
        { id: "result", label: "Result" },
        { id: "research", label: "Research" },
        { id: "design-system", label: "Design System" },
        { id: "new-design", label: "New Design" },
        { id: "prototype", label: "Prototype" },
        { id: "reflection", label: "Reflection" },
      ]}
    >
      <CaseStudyHeader
        title="Rearchitecting the E-Commerce Experience for MUJI Passport"
        heroSrc="/images/media/9QZI9DloUtfPWRxcnRpra3WOsE.png"
        heroAlt="MUJI Passport mobile app redesign hero showcase"
        meta={[
          { label: "Role", value: "Design, prototype" },
          { label: "Team", value: "Researcher, Designer" },
          { label: "Timeline", value: "2022" },
        ]}
      />

      <CaseStudySection id="overview" title="Background">
        <CaseStudyProse>
          {`"MUJI passport" is a free smartphone application designed to collect miles, use shopping coupons, and access information about MUJI anytime and anywhere. It provides news and store information to enable a more convenient shopping experience.

In this project, I collaborated with a researcher to conduct user research. We aimed to enhance customer engagement through personalized content and resolve usability issues by rebuilding the information architecture around user needs.

Note: This is a personal e-commerce concept project and not an official MUJI product.`}
        </CaseStudyProse>
      </CaseStudySection>

      <CaseStudySection id="result" title="Result">
        <CaseStudyBullets
          items={[
            "Drove higher user engagement and promo visibility through personalized discovery and coupon awareness.",
            "Reduced decision fatigue for online-to-offline shoppers by rebuilding the stock lookup flow.",
            "Simplified member tracking by consolidating purchase and mile history records.",
          ]}
        />
      </CaseStudySection>

      <CaseStudySection id="research" eyebrow="Design process" title="Survey">
        <CaseStudyProse>
          I collected 27 reviews from the App Store and Google Play and categorized them into 12
          themes. The most frequently reported issues were display problems, followed by member
          account and search function friction.
        </CaseStudyProse>
        <CaseStudyImage
          src="/images/media/TgCUihz7zXBi2eeQMzG5W1mp78A.png"
          alt="App Store and Google Play user review categorization chart"
        />
      </CaseStudySection>

      <CaseStudySection title="Focus Group">
        <p className="type-body-sm text-muted">
          Interviewees: 4 · Location: Meeting room · Duration: 1 hour
        </p>
        <CaseStudyProse>
          {`We ran a focus group with regular MUJI shoppers who had used MUJI Passport to uncover needs, pain points, and perceptions.

The lack of coupon expiration notifications stood out as a major frustration. Users also noted that purchase records were hard to find and appreciated grouping them alongside membership barcodes.`}
        </CaseStudyProse>
      </CaseStudySection>

      <CaseStudySection title="Persona">
        <div className="flex flex-col gap-4">
          <CaseStudyImage
            src="/images/media/8SKGjtG5Pai4txOfBCcxoPAMJOU.png"
            alt="MUJI Passport user persona profile"
          />
          <CaseStudyImage
            src="/images/media/sMuWvaHBLuX6AGJaKkAp8XhM7I.png"
            alt="User needs and shopping behavior summary"
          />
        </div>
      </CaseStudySection>

      <CaseStudySection id="design-system" title="Design System">
        <CaseStudyProse>
          After confirming the mood board, I created styles and reusable components to ensure a
          consistent user experience.
        </CaseStudyProse>
        <CaseStudyImage
          src="/images/media/QgtqXsxeFsGsP4bJSymX67jwxaQ.png"
          alt="MUJI Passport redesign typography, colors, and UI component library"
        />
      </CaseStudySection>

      <CaseStudySection id="new-design" eyebrow="New design" title="Enhanced Core Journeys">
        <CaseStudyProse>
          Based on focus group feedback, I enhanced 4 core journeys: reading MUJI articles,
          searching products, checking store inventory, and viewing purchase records.
        </CaseStudyProse>
        <CaseStudyImage
          src="/images/media/bpQbxP502QsUsGIYawTZooTfH4.png"
          alt="Overview of the 4 redesigned MUJI Passport user journeys"
        />
      </CaseStudySection>

      <CaseStudySection title="Read MUJI Articles & Save to Favourites">
        <CaseStudyProse>
          The home screen is the first impression of the app and should surface high-value content. I
          replaced the generic &ldquo;All&rdquo; tab with a &ldquo;Recommended&rdquo; tab to push
          relevant stories and added coupon expiration reminders directly on the homepage.
        </CaseStudyProse>
        <CaseStudyImage
          src="/images/media/495m73p65fMfYkJh7EwK011J8.png"
          alt="Redesigned homepage featuring Recommended articles and coupon alerts"
        />
      </CaseStudySection>

      <CaseStudySection title="Search for a Product">
        <CaseStudyProse>
          Because the existing app only displayed product names in search results, I enriched result
          cards with product thumbnails and prices so shoppers can scan and compare items
          intuitively.
        </CaseStudyProse>
        <CaseStudyImage
          src="/images/media/b8QbqkKnGucyiblJlvdrw7IN5w.png"
          alt="Redesigned product search screen with thumbnail images and prices"
        />
      </CaseStudySection>

      <CaseStudySection title="Check Inventory">
        <CaseStudyProse>
          Previously, inventory lookup opened a cramped, hard-to-read pop-up. I restructured product
          and store stock information for clarity, pinned the primary CTA to the bottom of the
          screen, and added a restock notification option for out-of-stock items.
        </CaseStudyProse>
        <CaseStudyImage
          src="/images/media/1k2epCexIePUYJecInqVgHvJ1hs.png"
          alt="Redesigned store inventory lookup and restock notification screen"
        />
      </CaseStudySection>

      <CaseStudySection title="Purchase Record">
        <CaseStudyProse>
          Purchase records and mile history were previously split across separate pages. I
          consolidated both into a single unified activity view so members can review transactions
          and miles together.
        </CaseStudyProse>
        <CaseStudyImage
          src="/images/media/mYrYJqKzMADmqnPrJEAFmrwczQ.png"
          alt="Consolidated purchase history and miles activity screen"
        />
      </CaseStudySection>

      <CaseStudySection id="prototype" title="Mockup Flow & Prototype">
        <CaseStudyProse>
          Explore the interactive Figma prototype and Whimsical mockup flow detailing screen
          transitions and edge cases.
        </CaseStudyProse>
        <div className="grid gap-6 md:grid-cols-2">
          {prototypeLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-md transition-transform duration-(--duration-press) ease-(--ease-out) active:scale-[0.985]"
            >
              <Card interactive className="overflow-hidden p-3">
                <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-white">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 810px) 520px, 100vw"
                    className="object-cover transition-transform duration-(--duration-slow) ease-(--ease-out) group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex items-center justify-between px-2 pt-4 pb-1">
                  <span className="type-h5 text-heading">{item.label}</span>
                  <ArrowUpRightIcon size={18} className="text-muted group-hover:text-heading" />
                </div>
              </Card>
            </a>
          ))}
        </div>
      </CaseStudySection>

      <CaseStudySection id="reflection" title="Reflection">
        <CaseStudyProse>
          This was one of the side projects I worked on after hours. Collaborating with a researcher
          and interviewing colleagues gave me firsthand insights that directly shaped how we
          brainstormed and validated every design decision.
        </CaseStudyProse>
      </CaseStudySection>
    </CaseStudyShell>
  );
}

export type SelectedProject = {
  index: number;
  slug: string;
  href: string;
  title: string;
  summary: string;
  tags: string[];
  cover: string;
  coverAlt: string;
};

export const selectedProjects: SelectedProject[] = [
  {
    index: 1,
    slug: "speedyfix",
    href: "/speedyfix",
    title: "Designing & Building an Auto Maintenance Operations Platform with AI",
    summary:
      "Designed and built an auto shop operations platform using AI research, Figma Agent wireframes, and Antigravity.",
    tags: ["AI Workflow", "SaaS Platform", "Design System"],
    cover: "/images/work/speedyfix/hero-mockup.jpg",
    coverAlt: "SpeedyFix auto maintenance operations platform displayed on a MacBook Pro inside an auto repair shop",
  },
  {
    index: 2,
    slug: "ai-assistant-ui-kit",
    href: "/ai-assistant-ui-kit",
    title: "Designing & Building an Interactive AI Assistant UI Kit",
    summary:
      "Built an interactive showcase with 13 assistant-ui component tabs, a 3-tier Figma token pipeline, and sanitized treasury workflows.",
    tags: ["AI Product", "UI Kit", "Design Tokens"],
    cover: "/images/work/ai-assistant-ui-kit/hero.jpg",
    coverAlt: "AI Assistant UI Kit collage showing the Assistant Demo with EUR/USD cashflow chart alongside floating Todo List and Sub Agent Task cards",
  },
  {
    index: 3,
    slug: "ai-mission",
    href: "/ai-mission",
    title: "Streamlining Workflow Management for Treasury Operations",
    summary:
      "Revamped an enterprise FX treasury platform with role-based views, flexible table controls, and full-page mission visibility.",
    tags: ["SaaS platform", "AI product"],
    cover: "/images/media/aN9H9iS3pkwl5LOHlhZEOVtWc.jpeg",
    coverAlt: "DTMS AI Mission treasury workflow table displayed on a tablet",
  },
  {
    index: 4,
    slug: "ai-slot",
    href: "/ai-slot",
    title: "Personalizing Casino Content with AI Recommendations",
    summary:
      "Designed AI-driven game recommendations and transparent RTP detail sheets to reduce discovery friction across all devices.",
    tags: ["Personalisation", "All Device"],
    cover: "/images/media/6mDpHYJZVLA4kWSlFIFfTECConk.png",
    coverAlt: "AI-powered slot game recommendation interface across desktop and mobile",
  },
  {
    index: 5,
    slug: "game",
    href: "/game",
    title: "Redesigning a Gaming Platform from 0 to 1",
    summary:
      "Led an end-to-end 2.0 mobile app revamp, design system, and centralized banking hub achieving over 70% user satisfaction.",
    tags: ["App and mobile web", "Design System"],
    cover: "/images/media/deyk2QuPYDEuahZ0va0AF4QhKmc.png",
    coverAlt: "Redesigned 2.0 gaming mobile app interface and components",
  },
  {
    index: 6,
    slug: "muji",
    href: "/muji",
    title: "Rearchitecting the E-Commerce Experience for MUJI Passport",
    summary:
      "Rebuilt information architecture around personalized discovery, store stock lookup, and consolidated purchase history.",
    tags: ["Self project", "UX research"],
    cover: "/images/media/juQBOwMZrsizIrkEF9HdCdPp0M.png",
    coverAlt: "MUJI Passport mobile app redesign screens showing personalized articles and inventory",
  },
  {
    index: 7,
    slug: "filter-usability",
    href: "/filter-usability",
    title: "Optimizing E-Commerce Discovery Through Filter Usability Testing",
    summary:
      "Compared category-based and tag-based product filters with Maze usability testing and interviews to propose a hybrid pattern.",
    tags: ["Self project", "Usability testing"],
    cover: "/images/media/fLj3iKqjdfpSFdfRPEPek6d0Z78.png",
    coverAlt: "E-commerce product listing filter usability comparison screens",
  },
];

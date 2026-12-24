export type PlaygroundCategory = "ai" | "branding" | "editorial" | "illustration";

export type PlaygroundImage = {
  src: string;
  alt: string;
  fit?: "contain" | "cover";
};

export type PlaygroundItem = {
  id: string;
  title: string;
  description: string;
  category: PlaygroundCategory;
  categoryLabel: string;
  /** Optional separate cover image for the canvas; defaults to images[0] */
  cover?: PlaygroundImage;
  images: PlaygroundImage[];
  href?: string;
  ctaLabel?: string;
  external?: boolean;
  /** Initial FigJam board position (px relative to board center (0,0) at 100% zoom) */
  x: number;
  y: number;
  width: number;
  rotate: number;
};

export type PlaygroundSticker = {
  id: string;
  src: string;
  alt: string;
  x: number;
  y: number;
  size: number;
  rotate: number;
};

export const playgroundItems: PlaygroundItem[] = [
  // ── Inner Ring (immediately visible around the center pinned memo at 100%) ──
  {
    id: "lemonhead-100",
    title: "100 Taiwanese Taste Mapsite",
    description:
      "An interactive map website bringing 100 hand-drawn Taiwanese culinary memories to life — drafted with Figma Agent and built with Claude Code.",
    category: "ai",
    categoryLabel: "AI Experiment",
    images: [
      {
        src: "/images/media/ek4LMrsM4uK3xrZHFOXy5meY0.png",
        alt: "100 Taiwanese Taste interactive map website with hand-drawn food illustrations",
      },
    ],
    href: "https://sylvialovedudu.github.io/lemonhead100/",
    ctaLabel: "Open 100 Taiwanese Taste",
    external: true,
    x: -364,
    y: -411,
    width: 325,
    rotate: -2,
  },
  {
    id: "pandan-man",
    title: "Pandan Man Website Redesign",
    description:
      "A playful digital home for my favourite cake shop, putting the cakes front and centre with a cleaner shopping flow — built with Figma Make and Gemini.",
    category: "ai",
    categoryLabel: "AI Experiment",
    images: [
      {
        src: "/images/playground/pandan-man-cover.png",
        alt: "Pandan Man cake shop website redesign preview",
      },
    ],
    href: "https://quota-purr-70572704.figma.site/",
    ctaLabel: "Open Pandan Man",
    external: true,
    x: 160,
    y: -436,
    width: 325,
    rotate: 1.8,
  },
  {
    id: "photo-booth",
    title: "Photo Frame Mini Site",
    description:
      "A K-pop fan art photo booth built with Gemini so fans can snap pictures with my illustrations and share them around the fandom.",
    category: "ai",
    categoryLabel: "AI Experiment",
    cover: {
      src: "/images/playground/photo-booth-cover.png",
      alt: "Illustrated K-pop fan art photo frame mini-site iPhone preview",
    },
    images: [
      {
        src: "/images/playground/photo-booth-mockup.jpg",
        alt: "Illustrated K-pop fan art photo frame mini-site preview",
        fit: "cover",
      },
    ],
    href: "https://sylvialovedudu.github.io/photo-booth/",
    ctaLabel: "Open Photo Booth",
    external: true,
    x: -455,
    y: -115,
    width: 200,
    rotate: 1.5,
  },
  {
    id: "family-game",
    title: "Family Game",
    description:
      "A lighthearted browser party game built as an AI coding side project for friends and family to play together on any screen.",
    category: "ai",
    categoryLabel: "Side Project",
    cover: {
      src: "/images/playground/family-game-cover.png",
      alt: "Family Game interactive web application iPad preview",
    },
    images: [
      {
        src: "/images/playground/family-game-laptop.jpg",
        alt: "Family Game interactive web application preview",
        fit: "cover",
      },
    ],
    href: "https://sylvialovedudu.github.io/family-game/",
    ctaLabel: "Play Family Game",
    external: true,
    x: 282,
    y: -93,
    width: 315,
    rotate: -1.6,
  },
  {
    id: "go-stop",
    title: "Go-Stop Score Counter",
    description:
      "A mobile-first mini site designed to help newbie Go-Stop players easily tally and count their card scores.",
    category: "ai",
    categoryLabel: "Side Project",
    cover: {
      src: "/images/playground/go-stop-cover.png",
      alt: "Go-Stop illustrated Hwatu cards preview",
    },
    images: [
      {
        src: "/images/playground/go-stop-mockup.jpg",
        alt: "Go-Stop mobile score counter mini site held in hand beside illustrated Hwatu cards",
        fit: "cover",
      },
    ],
    href: "https://sylvialovedudu.github.io/go-stop/",
    ctaLabel: "Open Go-Stop Counter",
    external: true,
    x: -94,
    y: 235,
    width: 165,
    rotate: 2.2,
  },
  {
    id: "lemonhead-journey",
    title: "Lemon Head — Journey Series",
    description:
      "Expressive linework illustrations capturing the sights, flavors, and quiet thoughts from my trip to Korea.",
    category: "illustration",
    categoryLabel: "Illustration",
    images: [
      { src: "/images/playground/journey-1.jpg", alt: "Lemon Head Journey Series illustration 1" },
      { src: "/images/playground/journey-2.jpg", alt: "Lemon Head Journey Series illustration 2" },
      { src: "/images/playground/journey-3.jpg", alt: "Lemon Head Journey Series illustration 3" },
      { src: "/images/playground/journey-4.jpg", alt: "Lemon Head Journey Series illustration 4" },
      { src: "/images/playground/journey-5.jpg", alt: "Lemon Head Journey Series illustration 5" },
    ],
    href: "/lemon-head",
    ctaLabel: "Explore Lemonhead",
    external: false,
    x: -453,
    y: 436,
    width: 255,
    rotate: -1.4,
  },
  {
    id: "cxc-studio",
    title: "CXC Studio",
    description:
      "Defined the brand positioning, logo mark, and visual identity system for CXC Studio — a digital studio helping brands build a competitive edge.",
    category: "branding",
    categoryLabel: "Branding",
    images: [
      { src: "/images/playground/cxc-studio-cover.png", alt: "CXC Studio business cards and brand identity" },
      { src: "/images/playground/cxc-studio-1.png", alt: "CXC Studio logo mark and identity overview" },
      { src: "/images/playground/cxc-studio-2.png", alt: "CXC Studio brand system applications" },
    ],
    x: 571,
    y: 316,
    width: 285,
    rotate: 1.4,
  },

  // ── Outer Ring (discovered as users pan & explore the board) ──
  {
    id: "body-factory",
    title: "Dietary of Body Factory",
    description:
      "A 2017 Young Pin Design Award–nominated book inspired by Wu Xing philosophy, using playful illustrations and interactive pages to explain healthy eating.",
    category: "editorial",
    categoryLabel: "Editorial",
    images: [
      { src: "/images/playground/body-factory-1.png", alt: "Dietary of Body Factory book cover and spread" },
      { src: "/images/playground/body-factory-2.png", alt: "Dietary of Body Factory illustrated inner pages" },
    ],
    x: -851,
    y: -373,
    width: 295,
    rotate: 1.4,
  },
  {
    id: "tian-cheng-wan-tong",
    title: "Tian Cheng Wan Tong Tea",
    description:
      "Logo design, business cards, and packaging mockups crafted for Tian Cheng Wan Tong, a specialty Pu'er tea producer.",
    category: "branding",
    categoryLabel: "Branding",
    images: [
      { src: "/images/playground/tea-1.png", alt: "Tian Cheng Wan Tong Pu'er tea logo design" },
      { src: "/images/playground/tea-2.png", alt: "Tian Cheng Wan Tong business card design" },
      { src: "/images/playground/tea-3.png", alt: "Tian Cheng Wan Tong tea packaging mockup" },
    ],
    x: 677,
    y: -423,
    width: 280,
    rotate: -1.8,
  },
  {
    id: "miaoli-memorial-garden",
    title: "Miaoli Memorial Garden",
    description:
      "Promotional leaflet and editorial layout created to communicate the calm, integrated park concept of Miaoli Memorial Garden.",
    category: "editorial",
    categoryLabel: "Editorial",
    images: [
      { src: "/images/playground/miaoli-cover.png", alt: "Miaoli Memorial Garden promotional leaflet layout" },
      { src: "/images/playground/miaoli-1.png", alt: "Miaoli Memorial Garden promotional leaflet spread" },
      { src: "/images/playground/miaoli-2.png", alt: "Miaoli Memorial Garden brochure inner spread" },
    ],
    x: -846,
    y: -56,
    width: 305,
    rotate: -1.2,
  },
  {
    id: "herb-dc",
    title: "Herb D.C",
    description:
      "Brand identity, logo proposals, and packaging direction for Herb D.C — bridging traditional Chinese herbal medicine with modern essential oils.",
    category: "branding",
    categoryLabel: "Branding",
    images: [
      { src: "/images/playground/herb-1.png", alt: "Herb D.C finalized brand identity and packaging" },
      { src: "/images/playground/herb-2.png", alt: "Herb D.C brand positioning concept diagram" },
      { src: "/images/playground/herb-3.png", alt: "Herb D.C logo proposal 1: Safe Research, Nurturing Life" },
      { src: "/images/playground/herb-4.png", alt: "Herb D.C logo proposal 2: Natural Ingredients & Meridian Circulation" },
      { src: "/images/playground/herb-5.png", alt: "Herb D.C logo proposal 3: Preserving Ancient Chinese Medicine" },
      { src: "/images/playground/herb-6.png", alt: "Herb D.C logo proposal 4: Eastern Medicinal Oils (Finalized)" },
    ],
    x: 699,
    y: 28,
    width: 305,
    rotate: 1.5,
  },
  {
    id: "taiwan-functional-recipe",
    title: "Taiwan Agricultural Functional Recipe",
    description:
      "Full editorial design and photography for a 50-recipe cookbook developed with the Agricultural Experiment Station and nutritionists.",
    category: "editorial",
    categoryLabel: "Editorial",
    images: [
      {
        src: "/images/playground/recipe-1.png",
        alt: "Taiwan Agricultural ingredients functional recipe book layout",
      },
    ],
    href: "https://issuu.com/tarilib/docs/tari-sp.196",
    ctaLabel: "View Ebook",
    external: true,
    x: -849,
    y: 322,
    width: 285,
    rotate: 1.1,
  },
  {
    id: "inscribed-hk-font",
    title: "Inscribed — Hong Kong Beiwei Type",
    description:
      "A cultural web showcase celebrating Hong Kong's iconic Beiwei (北魏體) neon sign typography and the stories inscribed across the city.",
    category: "ai",
    categoryLabel: "Side Project",
    images: [
      {
        src: "/images/playground/inscribed-hk-font.png",
        alt: "Inscribed HK Font web showcase featuring Hong Kong Beiwei neon sign typography",
      },
    ],
    href: "https://inscribed-hk-font.vercel.app/",
    ctaLabel: "Open Inscribed",
    external: true,
    x: 182,
    y: 252,
    width: 325,
    rotate: -1.2,
  },
  {
    id: "cxc-cin-phown",
    title: "CXC CIN PHOWN Technology",
    description:
      "Corporate identity system, logo, and printed brand collateral developed in-house to unify company touchpoints across business materials.",
    category: "branding",
    categoryLabel: "Branding",
    images: [
      {
        src: "/images/playground/cxc-tech-1.png",
        alt: "CXC CIN PHOWN Technology corporate identity system and business cards",
      },
    ],
    x: 920,
    y: 414,
    width: 300,
    rotate: -1.2,
  },
];

export const playgroundStickers: PlaygroundSticker[] = [
  {
    id: "sticker-lemonhead",
    src: "/images/media/HlHlc9HfTUAjUrLymetXIiMrwF0.png",
    alt: "Lemonhead sea otter sticker",
    x: -142,
    y: 666,
    size: 104,
    rotate: -7,
  },
  {
    id: "sticker-genie",
    src: "/images/media/VOh0UYbGqCVIIKYeXWXFwV28F0.png",
    alt: "Genie character sticker",
    x: -48,
    y: 532,
    size: 88,
    rotate: 8,
  },
];

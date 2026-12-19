# Sylvia Leung Portfolio — Design Guideline

> Source of truth for visual language, tokens, typography, layout, components, and motion.
> Implemented in `src/styles/tokens.css`, `src/lib/tokens.ts`, and `src/components/`, with a live preview at `/design-system`.

---

## 1. Brand Personality & Visual Direction

- **Voice & Vibe:** Editorial warmth meets tactile playfulness. Calm, structured enterprise UX thinking balanced with personal, hand-crafted illustration charm.
- **Core Motif:** **Warm paper + cool ink + tactile keycaps.**
  - Warm paper surfaces (`#f3f1ee`, `#ebe9e6`) feel like printed editorial spreads rather than cold SaaS white.
  - Classic serif headlines (`Libre Caslon Text`) give authority and warmth.
  - Clean sans-serif (`Public Sans`) keeps case-study reading crisp and scannable.
  - A 6-color keycap palette (`coral`, `orange`, `yellow`, `blue`, `purple`, `green`) acts as the playful accent layer—used sparingly on keycaps, small line icons, Venn diagrams, and illustrations.

### Design Principles
1. **Paper first, color second:** 90%+ of any page should be warm paper neutrals and cool ink text. Reserve accents for keycaps, icons, and illustrations—never large colored backgrounds.
2. **Editorial rhythm:** Generous whitespace (`80px`–`128px` between sections) and a strict `1080px` reading/content column keep long case studies effortless to scan.
3. **Tactile restraint:** Interactive elements respond crisply (`160ms` press, `scale(0.97)` or `2px–4px` keycap depression) without noisy bounce or layout shift.
4. **Content-led hierarchy:** Use serif (`Libre Caslon Text`) only for page/section titles (`H1`, `H2`) and project indices (`01`, `02`). Everything else uses `Public Sans`.

---

## 2. Color System

Defined in `src/styles/tokens.css`. Components always use **semantic tokens** (`bg-bg`, `bg-surface`, `text-heading`, `text-body`, `text-muted`, `border-border`), not raw hex values.

### Surfaces (Warm Paper)
| Token | Semantic Alias | Hex | Usage |
|---|---|---|---|
| `paper-50` | — | `#f8f7f7` | Subtle elevated paper tint |
| `paper-100` | `bg` | `#f3f1ee` | Global page background |
| `paper-200` | `surface` | `#ebe9e6` | Cards (Impact, Selected Work, AI Experiments) |
| `paper-300` | `surface-hover` | `#e1ded9` | Interactive card hover / pressed state |
| `white` | `surface-raised` | `#ffffff` | Keycap tops, secondary buttons, cursor pill |

### Ink (Cool Gray Text & Borders)
| Token | Semantic Alias | Hex | Usage |
|---|---|---|---|
| `ink-900` | — | `#111827` | Maximum emphasis |
| `ink-800` | `heading` | `#1f2937` | Headings, nav links, primary button fill |
| `ink-700` | — | `#374151` | Keycap letters, social icons, primary button hover |
| `ink-600` | `body` | `#4b5563` | Primary body copy |
| `ink-500` | — | `#6b7280` | Tag text, secondary labels |
| `ink-400` | `muted` | `#7a8c93` | Eyebrows, captions, nav hover, metadata labels |
| `ink-300` | `subtle` | `#9ca3af` | Dividers, subtle metadata |
| `ink-200` | `border-strong` | `#d1d5db` | Tag borders, secondary button borders, section rules |
| `ink-100` | `border` | `#e5e7eb` | Sticky nav bottom hairline, subtle dividers |
| `keycap-edge` | — | `#4a4a4a` | Keycap 1.5px outline & neutral shadow |

### Keycap Accents (Playful Layer)
| Token | Hex | Tint Pair | Usage |
|---|---|---|---|
| `coral` | `#ff4b53` | `coral-tint` (`#fcebef`) | Keycaps (`L E T`, `S H`), highlights |
| `orange` | `#ff8839` | `orange-tint` (`#fdeee3`) | Keycaps (`' S`, `A`), Product Thinking Venn, Devices icon |
| `yellow` | `#edc41a` | — | Keycaps (`C O N`, `P E`), star stickers |
| `blue` | `#65b9ff` | `blue-tint` (`#e8f3fd`) | Keycaps (`N E`, `O F`), User-Centered Venn, People icon, focus ring |
| `purple` | `#a38bff` | `purple-tint` (`#f4edff`) | Keycaps (`C T`, `M E`), Systems Thinking Venn, Timer icon, text selection |
| `green` | `#29cc6a` | — | Positive status / confirmation accents |

> [!TIP]
> **Contrast check:** `text-body` (`#4b5563`) on `bg-bg` (`#f3f1ee`) exceeds WCAG AA (> 6.5:1). Avoid using `text-muted` (`#7a8c93`) for long paragraphs—keep it for short labels, eyebrows, and captions.

---

## 3. Typography

Two self-hosted font families loaded via `next/font/local` (`src/lib/fonts.ts`):
- **Display / Editorial Serif:** `Libre Caslon Text` (`400`, `400 italic`, `700`) → `font-serif`
- **UI & Body Sans:** `Public Sans` (variable `100–900`, normal & italic) → `font-sans`

### Responsive Type Scale
Always use `.type-*` classes (or `<Heading>`, `<Text>`, `<Eyebrow>`) so sizes scale cleanly across breakpoints.

| Role | Class | Font | Weight | Line Height | Tracking | Desktop (`≥1200`) | Tablet (`810–1199`) | Mobile (`<810`) |
|---|---|---|---|---|---|---|---|---|
| Display / H1 | `.type-display` | Libre Caslon Text | 400 | 1.3 | -0.02em | 48px | 45px | 36px |
| Section H2 | `.type-h2` | Libre Caslon Text | 400 | 1.25 | -0.02em | 32px | 24px | 19px |
| Card / Sub H3 | `.type-h3` | Public Sans | 400 | 1.3 | -0.02em | 28px | 22px | 18px |
| Outcome H5 | `.type-h5` | Public Sans | 400 | 1.2 | -0.02em | 20px | 16px | 14px |
| Group Label H6 | `.type-h6` | Public Sans | 500 | 1.2 | +0.01em | 18px | 13px | 10px |
| Body | `.type-body` | Public Sans | 400 | 1.4 | 0 | 18px | 16px | 14px |
| Body Small | `.type-body-sm` | Public Sans | 400 | 1.4 | 0 | 16px | 13px | 12px |
| Tag / Label | `.type-tag` | Public Sans | 500 | 1.2 | -0.01em | 14px | 13px | 10px |
| Caption | `.type-caption` | Public Sans | 500 | 1.3 | 0 | 12px | 13px | 10px |

---

## 4. Layout, Grid & Spacing

### Breakpoints (Framer Parity)
| Token | Min Width | Target | Side Gutter | Section Gap |
|---|---|---|---|---|
| Default | `0px` | Mobile (`390px` ref) | `20px` | `80px` |
| `md:` | `810px` | Tablet (`810px` ref) | `40px` | `104px` |
| `lg:` | `1200px` | Desktop (`1440px` ref) | `40px` | `128px` |

### Container Widths & Radii
- **`.container-content` (`1080px`):** Default container for homepage, about, AI work, and case-study prose.
- **`.container-wide` (`1400px`):** Wide grids (e.g., `/lemon-head` Daily Drawing Gallery).
- **`max-w-bleed` (`1440px`):** Full-bleed case-study UI showcases (`/ai-slot`, `/branding`, `/editorial-design`).
- **Sticky Nav Height:** `64px` (`--spacing-nav`).
- **Base spacing unit:** `4px`.
- **Corner radii:** `rounded-sm` (`8px` keycaps/tiles) · `rounded-md` (`12px` cards) · `rounded-lg` (`24px` hero images) · `rounded-pill` (`999px` tags, buttons, cursor pill).

---

## 5. Component Inventory

| Component | Purpose |
|---|---|
| `Nav` | Sticky `64px` top bar (`bg-bg/85 backdrop-blur-md`), `SL` logo left, links right (`Work`, `AI`, `About me`, `Resume`), hamburger menu below `1200px`. |
| `Footer` | Centered `LET'S CONNECT` keycaps, coffee chat copy, Instagram / Email / LinkedIn icons. Shared across all 12 pages. |
| `Heading`, `Text`, `Eyebrow` | Semantic typography primitives backed by `.type-*`. |
| `Button` | `primary` (dark ink pill), `secondary` (white bordered pill), `link`. Press feedback `active:scale-[0.97]`. |
| `Tag`, `TagList` | Outlined category pills (`Saas platform`, `AI product`). |
| `Card` | Warm `bg-surface` container (`rounded-md`), optional `interactive` hover state. |
| `Keycap`, `KeycapWord` | Signature 3D keycap with colored shadow lip; `pressable` depresses smoothly with zero layout shift. |
| `ImpactCard` | 3-column outcome card with 24px accent line icon (`TimerIcon`, `DevicesIcon`, `PeopleIcon`) and `View project` link. |
| `WorkCard` | Split media/text case-study row (`1.35fr / 1fr` on `md+`) with serif index (`01 / 05`), `H3` title, and `TagList`. |
| `Section`, `SectionHeader` | Consistent vertical section rhythm and aligned headers. |
| `MetaRow` | 3-column `Role / Team / Timeline` definition list for case studies. |
| `CursorPill` | Desktop fine-pointer floating `"View Project"` cursor badge. |

---

## 6. Motion & Interaction Guidelines

- **UI Response (`--ease-out`):** `cubic-bezier(0.23, 1, 0.32, 1)` for presses (`160ms`), hover/menu toggles (`200ms`), and reveals (`300ms`).
- **On-Screen Movement (`--ease-in-out`):** `cubic-bezier(0.77, 0, 0.175, 1)` for carousels and slides.
- **Springs (`src/lib/tokens.ts`):** `snappy` (crisp UI), `playful` (hero keyboard items, stickers, fanned cards), `follow` (custom cursor).
- **Rules:**
  1. Animate only compositor properties (`transform`, `opacity`, `clip-path`).
  2. Gate hover effects with `hover-fine:` (`@media (hover: hover) and (pointer: fine)`).
  3. Respect `prefers-reduced-motion` (disable movement, keep instant or gentle fades).
  4. Never animate from `scale(0)`—start from `scale(0.95)` + `opacity: 0`.

---

## 7. Case Study Page Pattern

1. **Title** (`H2` serif)
2. **Hero Image** (`rounded-lg`, full `1080px` width)
3. **MetaRow** (`Role` / `Team` / `Timeline`)
4. **Background** (`H3` + prose)
5. **Result** (`H3` + 3 outcome bullets)
6. **Process & New Design** (`Eyebrow` + `H3` sections + diagrams/mockups; optional `1440px` full-bleed screens)
7. **Reflection** (`H3` + takeaway)
8. **Shared Footer** (`LET'S CONNECT`)

---

## 8. Accessibility & Quality Bar

- Unique `<title>` (`<Page> · Sylvia Leung`) and meta description on every route.
- Descriptive `alt` text for all content images; `alt=""` for decorative elements.
- Clear `:focus-visible` ring (`2px solid #65b9ff`) on all interactive controls.
- Explicit image dimensions / aspect ratios + self-hosted fonts (`display: "swap"`) for zero layout shift.

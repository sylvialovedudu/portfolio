# Sylvia Leung Portfolio — Design Guideline

> Source of truth for visual language, tokens, typography, layout, components, and motion.
> Derived from `https://sylvialeung.framer.website/` and implemented in `src/styles/tokens.css`, `src/lib/tokens.ts`, and `src/components/`.

---

## 1. Brand Personality & Visual Direction

- **Voice & Vibe:** Editorial warmth meets tactile playfulness. Calm, structured enterprise UX thinking balanced with personal, hand-crafted illustration charm.
- **Core Motif:** **Warm paper + cool ink + tactile keycaps.**
  - Warm stone/paper backgrounds (`#f3f1ee`, `#ebe9e6`) keep the portfolio feeling like printed editorial spreads rather than cold SaaS white.
  - Classic serif headlines (`Libre Caslon Text`) give authority and warmth.
  - Clean sans-serif (`Public Sans`) keeps case-study reading crisp and scannable.
  - A 6-color keycap palette (`coral`, `orange`, `yellow`, `blue`, `purple`, `green`) acts as the playful accent layer—used sparingly on keycaps, small line icons, Venn diagrams, and illustrations.

### Design Principles
1. **Paper first, color second:** 90%+ of any page should be warm paper neutrals and cool ink text. Reserve accents for keycaps, icons, and illustrations—never large colored backgrounds.
2. **Editorial rhythm:** Generous whitespace (`80px`–`128px` between sections) and a strict `1080px` reading/content column keep long case studies effortless to scan.
3. **Tactile restraint:** Interactive elements respond crisply (`160ms` press, `scale(0.97)` or `2px–4px` keycap depression) without noisy bounce or layout shift.
4. **Content-led hierarchy:** Headings use serif (`Libre Caslon Text`) only for page/section titles (`H1`, `H2`) and project indices (`01`, `02`). Everything else uses `Public Sans`.

---

## 2. Color System

All colors are defined in `src/styles/tokens.css`. Components must use **semantic tokens** (`bg-bg`, `bg-surface`, `text-heading`, `text-body`, `text-muted`, `border-border`), not raw hex values.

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
| `ink-300` | `subtle` | `#9ca3af` | Dividers, disabled/subtle metadata |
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

### Usage Rules
- **Do** keep body text at `text-body` (`#4b5563`) on `bg-bg` (`#f3f1ee`)—meets WCAG AA contrast (> 6.5:1).
- **Don't** use accent colors for body paragraphs or full-width section backgrounds.
- **Don't** introduce dark mode unless explicitly designed; the portfolio is intentionally light warm-paper only.

---

## 3. Typography

Two self-hosted font families loaded via `next/font/local` (`src/lib/fonts.ts`):
- **Display / Editorial Serif:** `Libre Caslon Text` (`400`, `400 italic`, `700`) → `font-serif`
- **UI & Body Sans:** `Public Sans` (variable `100–900`, normal & italic) → `font-sans`

### Responsive Type Scale
Always use the semantic `.type-*` utility classes (or `<Heading>` / `<Text>` / `<Eyebrow>`) so sizes scale automatically across breakpoints.

| Role | Class | Font | Weight | Line Height | Tracking | Desktop (`≥1280`) | Mobile (`≤1279`) |
|---|---|---|---|---|---|---|---|
| Display / H1 | `.type-display` | Libre Caslon Text | 400 | 1.25 | -0.02em | 40px | 30px |
| Heading / H2 | `.type-h2` | Libre Caslon Text | 400 | 1.25 | -0.02em | 28px | 22px |
| Title / H3 | `.type-h3` | Public Sans | 500 | 1.3 | -0.015em | 22px | 18px |
| Subtitle / H5 | `.type-h5` | Public Sans | 500 | 1.35 | -0.01em | 17px | 15px |
| Group Label H6 | `.type-h6` | Public Sans | 500 | 1.25 | +0.01em | 15px | 13px |
| Paragraph | `.type-body` | Public Sans | 400 | 1.65 | 0 | 16px | 14px |
| Secondary Body | `.type-body-sm` | Public Sans | 400 | 1.55 | 0 | 14px | 13px |
| Tag / Nav / Rail | `.type-tag` | Public Sans | 400–500 | 1.2 | -0.01em | 13px | 12px |
| Caption | `.type-caption` | Public Sans | 500 | 1.3 | 0 | 12px | 11px |

### Typography Rules
- Use `text-wrap: balance` on `H1`/`H2` and `text-wrap: pretty` on body copy (built into `.type-*`).
- Cap prose line length at `max-w-[45rem]` (`720px`) in case studies for comfortable reading.
- Never use ALL CAPS for section eyebrows (keep sentence/title case like `Design process`, `My Illustration`).

---

## 4. Layout, Grid & Spacing

### Breakpoints (Framer Parity)
| Tier | Width | Layout | Side Gutter | Section Gap |
|---|---|---|---|---|
| Mobile | `< 768px` | Mobile stack | `20px` | `80px` |
| iPad / Tablet | `768px – 1279px` | Mobile stack with generous inset | `60px` | `96px` |
| Desktop / Laptop | `≥ 1280px` | Desktop split / rail | `80px` (`40px` nav & rail) | `120px` |

### Container Widths
- **`.container-content` (`1080px`):** Default container for homepage, about, AI work, and case-study prose.
- **`.container-wide` (`1400px`):** Wide grids such as the `/lemon-head` Daily Drawing Gallery.
- **`max-w-bleed` (`1440px`):** Full-bleed case-study showcase screens (`/ai-slot`, `/branding`, `/editorial-design`).
- **Sticky Nav Height:** `64px` (`--spacing-nav`).

### Spacing Scale & Radii
- Base grid: **4px** (`--spacing: 0.25rem`).
- Common internal card padding: `16px` (`p-4`) for compact cards (Impact), `8px` (`p-2`) outer frame for media-split cards (Selected Work).
- Corner radii:
  - `rounded-sm` (`8px`): Keycaps, inner card media tiles
  - `rounded-md` (`12px`): Cards (Impact, Selected Work, Experiment)
  - `rounded-lg` (`24px`): Case-study hero images
  - `rounded-pill` (`999px`): Tags, buttons, custom cursor pill

---

## 5. Component Inventory & Usage

| Component | File | Purpose & Rules |
|---|---|---|
| `Nav` | `src/components/site/nav.tsx` | Sticky `64px` top bar, translucent paper (`bg-bg/85 backdrop-blur-md`), `SL` logo left, links right (`Work`, `AI`, `About me`, `Resume`). Collapses to hamburger below `1200px`. |
| `Footer` | `src/components/site/footer.tsx` | Centered `LET'S CONNECT` keycaps, coffee chat copy, Instagram / Email / LinkedIn icon links. Shared across all 12 pages. |
| `Heading`, `Text`, `Eyebrow` | `src/components/ui/typography.tsx` | Semantic wrappers around `.type-*` utilities. Always separate visual `level` from semantic HTML `as` when needed. |
| `Button` | `src/components/ui/button.tsx` | Variants: `primary` (dark ink pill), `secondary` (white bordered pill), `link` (inline text). Press feedback `active:scale-[0.97]`. Automatically uses `<Link>` for internal routes and `target="_blank"` for external URLs. |
| `Tag`, `TagList` | `src/components/ui/tag.tsx` | Outlined pill labels for project categories (`Saas platform`, `AI product`). |
| `Card` | `src/components/ui/card.tsx` | Warm `bg-surface` (`#ebe9e6`) container with `rounded-md`. Pass `interactive` for subtle hover darken on fine pointers. |
| `Keycap`, `KeycapWord` | `src/components/ui/keycap.tsx` | Brand signature 3D keycap built with layered `box-shadow` lips. `pressable` depresses `2px` on hover and `4px` on active with zero layout shift. |
| `ImpactCard` | `src/components/ui/impact-card.tsx` | 3-up grid card: 24px accent line icon (`TimerIcon`, `DevicesIcon`, `PeopleIcon`), `H5` outcome statement, `View project` footer link. |
| `WorkCard` | `src/components/ui/work-card.tsx` | Horizontal 2-column card (`1.35fr / 1fr` on `md+`): 4:3 image left with subtle `scale(1.02)` hover zoom, serif index (`01 / 05`), `H3` title, and `TagList` right. |
| `Section`, `SectionHeader` | `src/components/ui/section.tsx` | Enforces consistent vertical rhythm (`section-gap`) and centered or left-aligned headers. |
| `MetaRow` | `src/components/ui/meta-row.tsx` | 3-column `Role / Team / Timeline` definition list for case-study headers. |
| `CursorPill` | `src/components/ui/cursor-pill.tsx` | Floating white pill (`View Project`) paired with pointer arrow for Selected Work hover state on desktop fine pointers. |

---

## 6. Motion & Interaction Guidelines

Defined in `src/styles/tokens.css` (CSS) and `src/lib/tokens.ts` (Motion JS).

### Curves & Durations
- **UI Response (`--ease-out`):** `cubic-bezier(0.23, 1, 0.32, 1)` — starts fast, settles cleanly. Use for presses, reveals, menus, and hover transitions.
- **On-Screen Movement (`--ease-in-out`):** `cubic-bezier(0.77, 0, 0.175, 1)` — for sliding carousels or layout shifts.
- **Durations:**
  - Press feedback: `160ms` (`--duration-press`)
  - Hover / small UI toggle: `200ms` (`--duration-fast`)
  - Standard reveal: `300ms` (`--duration-base`)
  - Image zoom / hero choreography: `500ms` (`--duration-slow`)
- **Springs (Motion JS):**
  - `spring.snappy` (`duration: 0.35, bounce: 0`): crisp UI states
  - `spring.playful` (`duration: 0.5, bounce: 0.25`): hero keyboard objects, stickers, fanned photo cards
  - `spring.follow` (`stiffness: 400, damping: 40, mass: 0.6`): custom cursor tracking

### Interaction Rules
1. **Only animate compositor properties** (`transform`, `opacity`, `clip-path`). Never animate `width`, `height`, `top`, `left`, or `margin`.
2. **Gate hover states** behind `@media (hover: hover) and (pointer: fine)` (via the `hover-fine:` Tailwind variant) so touch devices don't get stuck in hover states.
3. **Always support `prefers-reduced-motion`:** disable transforms/slides and fall back to instant state changes or subtle opacity fades.
4. **Never animate from `scale(0)`:** start popovers/reveals from `scale(0.95)` + `opacity: 0`.
5. **Keep custom cursor desktop-only:** hide `CursorPill` on touch devices and when keyboard-navigating.

---

## 7. Case Study Page Pattern

Every UX case study (`/ai-mission`, `/ai-slot`, `/game`, `/muji`, `/filter-usability`) follows this consistent vertical flow inside `.container-content`:

1. **Title** (`H2` serif)
2. **Hero Image** (`rounded-lg`, full width of `1080px` container)
3. **MetaRow** (`Role` / `Team` / `Timeline`)
4. **Background** (`H3` + concise prose)
5. **Result** (`H3` + 3 scannable outcome bullets)
6. **Process & New Design** (Eyebrow + `H3` subsections + full-width or grid visual artifacts; full-bleed `1440px` allowed for wide UI showcases)
7. **Reflection** (`H3` + personal takeaway)
8. **Shared Footer** (`LET'S CONNECT`)

---

## 8. Accessibility & Quality Bar

- **Unique page metadata:** Every route defines its own `<title>` (`<Page> · Sylvia Leung`) and meta description.
- **Meaningful `alt` text:** Decorative images (nav logo, ambient stickers) use `alt=""`; case-study diagrams, UI mockups, and illustrations require descriptive `alt` text.
- **Keyboard & focus:** All interactive elements show a `2px solid #65b9ff` (`--color-focus`) outline on `:focus-visible`. Mobile menu closes on `Escape` and route change.
- **Zero layout shift:** Always provide explicit `width`/`height` or aspect-ratio wrappers for images; fonts self-host with `display: "swap"`.

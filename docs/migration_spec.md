# Portfolio Migration Spec: Framer → Code (Antigravity) → Vercel

## 1. Goal
Rebuild the existing Framer portfolio as a code project you own, hosted on Vercel's free (Hobby) tier, so you can cancel the Framer subscription. It should look and feel the same, or better, and keep the same URLs and custom domain.

| | Framer (today) | Code + Vercel (target) |
|---|---|---|
| Cost | Monthly Framer site plan | \$0 on Vercel Hobby (domain renewal only) |
| Ownership | Locked inside Framer | Your own code in a GitHub repo |
| Editing | Visual editor | Ask Antigravity, or edit code / Markdown |
| Hosting | Framer | Vercel (global CDN, HTTPS, preview links) |

> [!NOTE]
> **Can it deploy to Vercel? Yes.** A static or Next.js portfolio is a standard Vercel use case. Vercel Hobby is free for **personal, non-commercial** sites. If the portfolio sells services directly (for example, client checkout), check Vercel's terms or consider Pro.

## 2. Recommended Tech Stack
| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js (App Router) + TypeScript** | Made by Vercel, so deploys with no config. Also supports SEO and image optimization |
| Styling | **Tailwind CSS** | Quick to match Framer's spacing and typography |
| UI components | **shadcn/ui** (only where needed) | Accessible building blocks for nav, dialogs, etc. |
| Animation | **Motion** (formerly Framer Motion) | The same motion model Framer uses, so effects translate closely |
| Content | **MDX / Markdown files** for projects | Replaces the Framer CMS; adding a project means adding a file |
| Hosting | **Vercel** + GitHub | Every push deploys automatically; each branch gets a preview URL |

*Alternative:* Astro, if the site is almost entirely static and you want the smallest possible bundle. It also deploys to Vercel.

## 3. Antigravity Skills & Tools to Use
| Phase | Skill / tool | Used for |
|---|---|---|
| Capture the old site | **browser subagent** (`/browser`) | Visit your Framer site, take screenshots of every page, and record text, colors, fonts and animations |
| Build UI | **shadcn** skill | Project setup, components, applying a design spec |
| Polish | **emil-design-eng** | Hover and press states, spacing, the small details |
| Motion | **animate**, **choreograph**, **gestures** | Recreate Framer's scroll and hover effects, page entrances, staggered lists |
| Quality | **fix-layout-shift**, **animation-performance**, **break-ui** | Remove content jumps, keep animations smooth, test long or empty content |
| Deploy | **Vercel plugin** (already installed but **disabled**; enable it in the Plugins Manager) | Link the project, deploy, connect the domain |
| Planning | `/plan` or `/goal` | Long, multi-step build sessions |

## 4. Migration Phases

```mermaid
flowchart LR
  A["1. Audit Framer site"] --> B["2. Export assets & content"]
  B --> C["3. Scaffold project"]
  C --> D["4. Rebuild pages"]
  D --> E["5. Motion & polish"]
  E --> F["6. QA & SEO parity"]
  F --> G["7. Deploy to Vercel"]
  G --> H["8. Domain cutover"]
  H --> I["9. Cancel Framer"]
```

### Phase 1: Audit (about half a day)
- [ ] List every page and URL (home, about, each project, contact, 404).
- [ ] Screenshot every page at desktop (1440px), tablet (768px) and mobile (390px).
- [ ] Record design tokens: colors, fonts (name and source), type scale, spacing, corner radius.
- [ ] List interactions: hover effects, scroll animations, page transitions, carousels.
- [ ] List integrations: contact form, analytics, embeds (Vimeo, Figma, Calendly, etc.).
- [ ] Record SEO details: page titles, descriptions, OG images, favicon.

### Phase 2: Export assets & content
- [ ] Download the original images and videos (use your source files where you can, since Framer's copies are compressed).
- [ ] Export the Framer CMS collections to CSV, then convert them to Markdown/MDX files.
- [ ] Get the font files or Google Fonts names, and check you are licensed to self-host any paid fonts.

### Phase 3: Scaffold
- [ ] Create a Next.js + TypeScript + Tailwind project in `~/.gemini/antigravity/scratch/portfolio` (or a folder you choose).
- [ ] Set up design tokens (colors, fonts) in the Tailwind/CSS theme.
- [ ] Create a GitHub repo and push the code.
- [ ] Deploy an empty site to Vercel early, to confirm the pipeline works.

### Phase 4: Rebuild pages
- [ ] Shared layout: nav, footer, container widths.
- [ ] Home → Projects index → Project detail template (driven by MDX) → About → Contact → 404.
- [ ] Use `next/image` for responsive, optimized images.
- [ ] Compare each page side by side with the Phase 1 screenshots.

### Phase 5: Motion & polish
- [ ] Recreate the key Framer animations with Motion.
- [ ] Respect `prefers-reduced-motion` (show less or no animation for users who turn it off).
- [ ] Do a polish pass on hover, focus and press states.

### Phase 6: QA & SEO parity
- [ ] Lighthouse score of 90+ for Performance, Accessibility, Best Practices and SEO.
- [ ] Metadata, OG images, `sitemap.xml`, `robots.txt`, favicon.
- [ ] Contact form works. Framer forms disappear with the subscription, so replace them with Formspree, Resend or a Vercel serverless function.
- [ ] Analytics: Vercel Web Analytics (free tier) or Plausible/GA.
- [ ] Test on real mobile devices and in Safari.

### Phase 7: Deploy
- [ ] Connect the GitHub repo to Vercel so pushes to `main` go to production.
- [ ] Check the production build on the `*.vercel.app` URL.

### Phase 8: Domain cutover (SKIPPED for now: no custom domain; site will be `sylvialeung.vercel.app`. You can add a domain later for about \$10/yr)
- [ ] Add the custom domain in Vercel → Project → Domains.
- [ ] Update DNS at your registrar: `A` record → `76.76.21.21`, `www` → `CNAME cname.vercel-dns.com` (Vercel shows the exact values).
- [ ] Add redirects in `next.config` for any URLs that change, so you don't lose SEO.
- [ ] Wait for DNS to update and HTTPS to be issued, then check every page again.

### Phase 9: Decommission Framer
- [ ] Update the Resume, LinkedIn and Instagram bio links to the new URL.
- [ ] Keep Framer running for about 1–2 weeks after launch as a fallback.
- [ ] Confirm all images are saved locally, then cancel the Framer plan.

## 5. Acceptance Criteria
- Every Framer page has a matching page at the same URL, or a redirect.
- Visual match on desktop and mobile; differences are only deliberate improvements.
- Lighthouse 90+ on all four categories.
- All external links (resume, socials, AI projects, Figma, Whimsical, Issuu) work.
- Live at `sylvialeung.vercel.app` with HTTPS; all images self-hosted; Framer subscription cancelled.

## 6. Risks
| Risk | Mitigation |
|---|---|
| Framer's code export isn't usable | Rebuild from screenshots and content instead of exporting Framer's code |
| Complex Framer interactions | Rebuild them with Motion; simplify where it makes sense |
| Images lost after cancelling | Download all assets in Phase 2, before cancelling |
| Losing the visual editor | Projects live in MDX files; Antigravity can make edits on request |

## 7. Decisions (answered)
| Question | Answer | Impact |
|---|---|---|
| Framer URL | https://sylvialeung.framer.website/ | Audited, see section 8 |
| CMS? | **None** (all 12 pages are static) | Use typed TS/MDX content files; no CMS export needed |
| Custom domain? | **No** | Launch on `sylvialeung.vercel.app`; **skip Phase 8** |
| Integrations? | **None** (no forms or analytics) | Contact is only `mailto:` and social links. Analytics optional |
| Design | **Copy content & structure**; motion may change | Copy text and structure word for word; adjust motion freely in Phase 5 |

## 8. Audit Findings
Full report (verbatim copy, image URLs, screenshots): [audit_report.md](file:///Users/sylvialeung/.gemini/antigravity/brain/1401a2d3-3154-4099-9983-d157f72d19e5/scratch/audit_report.md)

### Sitemap (12 routes, keep the same paths)
| Route | Type | Notable parts |
|---|---|---|
| `/` | Home | Interactive keyboard hero (4 clickable items), Venn diagram with hover callouts, 3 impact cards, 5 selected-work cards with custom "View Project" cursor |
| `/ai-work` | Listing | 3 AI experiment cards with tool icons and external links |
| `/about-me` | About | Portrait and sticker, work timeline (HK/Taiwan), 3 values, fanned 7-card photo stack |
| `/ai-mission` | Case study | Role/Team/Timeline, process, 3-slide carousel |
| `/ai-slot` | Case study | Full-width showcase images |
| `/game` | Case study | 3-column principles, 2-column survey |
| `/muji` | Case study | Figma and Whimsical link cards |
| `/filter-usability` | Case study | Metric comparison blocks, interviewee feedback |
| `/lemon-head` | Illustration | Characters, 4 category banners, 12-image gallery |
| `/graphic-design` | Hub | 2×2 project grid (**not in nav**; add a link) |
| `/branding` | Gallery | 4 brand projects, image tiles |
| `/editorial-design` | Gallery | 3 book/leaflet projects, Issuu link |

### Design tokens
- **Fonts:** `Libre Caslon Text` (h1/h2, Google Fonts) + `Public Sans` (everything else, Google Fonts). Drop Inter/Geist (Framer fallbacks).
- **Type scale (desktop / tablet / mobile):** h1 48/45/36 · h2 32/24/19 · h3 28/22/18 · body 18/16/14 · small 16/13/12 · tag 14/13/10.
- **Colors:** page background `#f3f1ee`, card `#ebe9e6`, heading `#1f2937`, body `#4b5563`, muted `#7a8c93`, border `#e5e7eb`; accents coral `#ff4b53`, orange `#ff8839`, yellow `#edc41a`, blue `#65b9ff`, purple `#a38bff`, green `#29cc6a`.
- **Layout:** 1080px content width; some full-width 1440px showcases; breakpoints at 1200px and 810px.

### Reusable components to build
`Nav` (sticky 64px, hamburger below 1200px) · `Footer` (LET'S CONNECT keycaps + socials) · `KeyboardHero` · `VennDiagram` · `ImpactCard` · `WorkCard` + `CustomCursor` · `CaseStudyLayout` (Title → Hero → Meta → Background → Result → sections → Reflection) · `MetaRow` · `Carousel` · `FannedCards` · `ImageGallery` · `ExperimentCard`

### Content model
No CMS, so store content as typed files:
- `content/projects.ts`: the 5 case studies (title, slug, tags, hero, index), which feed both the home cards and the case-study pages.
- `content/case-studies/*.mdx`: one file per case study, using the components above.

### Bugs on the Framer site to fix in the rebuild
- [ ] `/game` footer social links are empty.
- [ ] `/ai-mission` 3rd carousel slide has no image.
- [ ] Every page has the same `<title>`. Give each page its own title and description.
- [ ] All images have empty `alt` text. Write real alt text.
- [ ] `/graphic-design`, `/branding`, `/editorial-design` aren't linked from navigation.
- [ ] On `/graphic-design`, "Lemon Head - Journey Series" links to `/` (wrong target).
- [ ] Typos in copy ("Practise", "an Gaming Platform", "Be Empathy"). Ask before changing your wording.

### Assets
~150 images on `framerusercontent.com`. Download them into `public/images/<page>/` with a script (keep the original resolution) **before cancelling Framer**. Your own source files are better wherever you have them.

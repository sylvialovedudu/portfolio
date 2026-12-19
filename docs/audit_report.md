The following is a <SYSTEM_MESSAGE> not actually sent by the user. It is provided by the system as important information to pay attention to.

<SYSTEM_MESSAGE>
[Message] timestamp=2026-12-13T06:58:31Z sender=9599710b-9701-4d3d-b58d-9321f98a7131 priority=MESSAGE_PRIORITY_HIGH content=COMPLETED / TASK_COMPLETED

Full read-only audit of **https://sylvialeung.framer.website/** completed. All 12 internal pages listed in `sitemap.xml` (9 linked across navigation/hero/cards plus 3 additional pages discovered via `sitemap.xml`) were visited and audited.

---

## 1. Site Map & Page Inventory (12 Internal Pages)

Every page shares the `<title>` **`Sylvia Leung portfolio`**.

| # | URL Path | Page Title | Discovery Source |
|---|---|---|---|
| 1 | `/` | `Sylvia Leung portfolio` | Root / Nav Logo (`Work` links to `/#selected-work`) |
| 2 | `/ai-work` | `Sylvia Leung portfolio` | Top Nav (`AI`) & Hero Keyboard (Wand) |
| 3 | `/about-me` | `Sylvia Leung portfolio` | Top Nav (`About me`) & Hero Keyboard (Pencil) |
| 4 | `/lemon-head` | `Sylvia Leung portfolio` | Hero Keyboard (Croissant) & `/graphic-design` |
| 5 | `/ai-mission` | `Sylvia Leung portfolio` | Homepage Impact Card 1 & Selected Work `01 / 05` |
| 6 | `/ai-slot` | `Sylvia Leung portfolio` | Homepage Impact Card 2 & Selected Work `02 / 05` |
| 7 | `/game` | `Sylvia Leung portfolio` | Homepage Impact Card 3 & Selected Work `03 / 05` |
| 8 | `/muji` | `Sylvia Leung portfolio` | Homepage Selected Work `04 / 05` |
| 9 | `/filter-usability` | `Sylvia Leung portfolio` | Homepage Selected Work `05 / 05` |
| 10 | `/graphic-design` | `Sylvia Leung portfolio` | `sitemap.xml` (unlinked from main nav/homepage) |
| 11 | `/branding` | `Sylvia Leung portfolio` | `sitemap.xml` & linked from `/graphic-design` |
| 12 | `/editorial-design` | `Sylvia Leung portfolio` | `sitemap.xml` & linked from `/graphic-design` |

Also verified: `https://sylvialeung.framer.website/sitemap.xml` (lists the exact 12 URLs above).

---

## 2. Page-by-Page Breakdown (Structure, Verbatim Copy, Media & Screenshots)

### Shared Global Components
- **Top Navigation Bar** (present on all 12 pages; fixed/sticky `height: 64px`):
  - Logo image (`alt=""`, `40×31.07px`): `https://framerusercontent.com/images/ou3oTUzvwqj4wfTEM2wAGm4ZiQ.png?width=112&height=87` -> links to `./`
  - Links: `Work` -> `./#selected-work`, `AI` -> `./ai-work`, `About me` -> `./about-me`, `Resume` (`target="_blank"`) -> `https://drive.google.com/file/d/1P1q4h9hVQZ8YHX3aF9w6ayaXWMVhrgeQ/view?usp=sharing`
- **Footer (`LET'S CONNECT`)** (present on all 12 pages):
  - Keycap letters: `L` `E` `T` `'` `S` / `C` `O` `N` `N` `E` `C` `T`
  - Desktop (`>=1200px`) copy: `I'm always up for a good conversation and a cup of coffee, so feel free to contact me if you want to talk design :)`
  - Tablet/Mobile (`<1200px`) copy: `I'm always up for a good conversation so feel free to contact me if you want to talk design :)`
  - Social icon links (`target="_blank"`):
    - Instagram: `https://www.instagram.com/sylvialovedudu/`
    - Email: `mailto:sylvialeung1994@gmail.com`
    - LinkedIn: `https://www.linkedin.com/in/sylvia-leung`
    - *(Note: On `/game`, these 3 footer social links have empty `href=""`.)*

---

### Page 1: `/` (Homepage)
- **Screenshots**:
  - Desktop (`1440×900`):
    - Hero: `/Users/sylvialeung/.gemini/antigravity/brain/9599710b-9701-4d3d-b58d-9321f98a7131/browser_sandbox/screenshots/step_4_shot_1.png`
    - My Design Practise (default & hover): `/Users/sylvialeung/.gemini/antigravity/brain/9599710b-9701-4d3d-b58d-9321f98a7131/browser_sandbox/screenshots/step_22_shot_1.png`, `/Users/sylvialeung/.gemini/antigravity/brain/9599710b-9701-4d3d-b58d-9321f98a7131/browser_sandbox/screenshots/step_115_shot_1.png`
    - My Impact & Outcomes: `/Users/sylvialeung/.gemini/antigravity/brain/9599710b-9701-4d3d-b58d-9321f98a7131/browser_sandbox/screenshots/step_22_shot_2.png`
    - My Selected Work (with custom cursor): `/Users/sylvialeung/.gemini/antigravity/brain/9599710b-9701-4d3d-b58d-9321f98a7131/browser_sandbox/screenshots/step_115_shot_2.png`
    - Footer: `/Users/sylvialeung/.gemini/antigravity/brain/9599710b-9701-4d3d-b58d-9321f98a7131/browser_sandbox/screenshots/step_22_shot_3.png`
  - Mobile (`390×844`):
    - `/Users/sylvialeung/.gemini/antigravity/brain/9599710b-9701-4d3d-b58d-9321f98a7131/browser_sandbox/screenshots/step_22_shot_4.png`
- **Section-by-Section Structure & Verbatim Copy**:
  1. **Header Navigation** (shared)
  2. **Hero Banner**:
     - Eyebrow: `Hi !  I'm Sylvia Leung`
     - `<h1>`: `I design products that feel simple , even they are not.`
     - Subtitle: `Currently designing complex B2B finance platform and play with Ai`
     - Prompt: `Click or tap an item to explore`
     - Interactive Keyboard Illustration with 4 clickable overlays:
       - Pencil -> `/about-me`
       - Mouse -> `/#selected-work`
       - Magic Wand -> `/ai-work`
       - Croissant -> `/lemon-head`
  3. **My Design Practise**:
     - `<h2>`: `My Design Practise`
     - Subtitle: `Great design is a balancing act. Here’s how I connect empathy, strategy, and systems to craft thoughtful products.`
     - Desktop Venn diagram labels: `User-Centered Thinking` / `Product Thinking` / `System thinking` / Center: `Balanced Design Solution`
     - Hover callouts (and stacked card text on `<1200px` breakpoints):
       - `User-Centered Thinking`: `Who is the user?` / `What problem are we solving for them?` / `Where does friction occur?`
       - `Product Thinking`: `How do we measure success?` / `What are the constraints and trade-offs?` / `Does this scale?`
       - `Systems Thinking`: `How does this affect the entire system?` / `Who else interacts with this data?` / `Is this reusable and maintainable?`
  4. **My Impact & Outcomes**:
     - `<h2>`: `My Impact & Outcomes`
     - Subtitle: `Key metrics and featured enterprise solutions delivered across product platforms and complex user workflows.`
     - 3 Metric Cards:
       1. `Reduction in Operational Handling Time` | `View project` -> `./ai-mission`
       2. `70 % Satisfaction of App  Revamp` | `View project` -> `./ai-slot`
       3. `Increased Engagement via Personalisation` | `View project` -> `./game`
  5. **My Selected Work** (`#selected-work`):
     - `<h2>`: `My Selected Work`
     - 5 Case Study Cards (hover triggers custom `"View Project"` cursor):
       1. `01` `/ 05` | `Streamlining Workflow Management for Treasury Operations` | Tags: `Saas platform`, `AI product` -> `./ai-mission`
       2. `02` `/ 05` | `Personalizing Casino Content with AI Recommendations` | Tags: `Personalisation`, `All Device` -> `./ai-slot`
       3. `03` `/ 05` | `Redesigning an Gaming Platform from 0 to 1` | Tags: `App and mobile web`, `Design System` -> `./game`
       4. `04` `/ 05` | `Rearchitecting the E-Commerce Experience for MUJI Passport` | Tags: `Self project`, `Ux research` -> `./muji`
       5. `05` `/ 05` | `Optimizing E-Commerce Discovery Through Filter Usability Testing` | Tags: `Self project`, `Usability testing` -> `./filter-usability`
  6. **Footer** (shared)
- **Media URLs (`alt=""` on all)**:
  - Nav logo: `https://framerusercontent.com/images/ou3oTUzvwqj4wfTEM2wAGm4ZiQ.png?width=112&height=87`
  - Hero keyboard SVG: `https://framerusercontent.com/images/iN15TXsAnuY5wHXFUmsFx89VKc.svg?width=614&height=371`
  - Hero Pencil: `https://framerusercontent.com/images/2Koec1fTtNpBUF1GFJ432afQUs.png?width=561&height=450`
  - Hero Mouse: `https://framerusercontent.com/images/MOYty1IEdZz1Iwe223G9pvraaE.png?width=555&height=648`
  - Hero Magic Wand: `https://framerusercontent.com/images/5JsTz56M1IuclprRUBlzPtKZDI.png?width=868&height=840`
  - Hero Croissant: `https://framerusercontent.com/images/XuoAd4oD9aAMZctSKhTE14MQNpQ.png?width=486&height=284`
  - Selected Work 01: `https://framerusercontent.com/images/aN9H9iS3pkwl5LOHlhZEOVtWc.jpeg?width=1632&height=1335`
  - Selected Work 02: `https://framerusercontent.com/images/6mDpHYJZVLA4kWSlFIFfTECConk.png?width=2932&height=2188`
  - Selected Work 03: `https://framerusercontent.com/images/deyk2QuPYDEuahZ0va0AF4QhKmc.png?width=3045&height=2283`
  - Selected Work 04: `https://framerusercontent.com/images/juQBOwMZrsizIrkEF9HdCdPp0M.png?width=2932&height=2188`
  - Selected Work 05: `https://framerusercontent.com/images/fLj3iKqjdfpSFdfRPEPek6d0Z78.png?width=2932&height=2188`

---

### Page 2: `/ai-work`
- **Screenshots**: `/Users/sylvialeung/.gemini/antigravity/brain/9599710b-9701-4d3d-b58d-9321f98a7131/browser_sandbox/screenshots/step_36_shot_1.png`
- **Structure & Verbatim Copy**:
  1. **Header Navigation**
  2. **Page Intro**:
     - Heading: `Build & Experiment with AI`
     - Copy: `I’m obsessed with how AI changes the way we make digital products.\n Here’s a collection of my recent experiments—from generative UI components to full-fledged websites—where I use AI as a thought partner to code, test, and bring concepts to life.`
  3. **Experiment Cards (3 external project cards)**:
     - Card 1 (`https://sylvialovedudu.github.io/lemonhead100/`):
       - Title: `100 Taiwanese Taste Mapsite`
       - Copy: `An interactive map website bringing 100 hand-drawn Taiwanese culinary memories to life.\n\n- Drafted the design with Figma Agent\n- build and deploy with Claude code.`
     - Card 2 (`https://quota-purr-70572704.figma.site/`):
       - Title: `Pandan Man website redesign`
       - Copy: `I redesigned the website for Pandan Man, my favourite cake shop, to give its playful cakes a fresh digital home. The new design puts the cakes front and centre, with a cleaner layout and a more intuitive shopping experience.\n\n- Drafted, design, build site with Figma make\n- Collect the data using Gemini`
     - Card 3 (`https://sylvialovedudu.github.io/photo-booth/`):
       - Title: `Photo frame mini site`
       - Copy: `I'm really into K-pop idols and illustration, so I mash them together. I built a photo frame mini-site with Gemini so fans can snap pictures with my fan art—great for sharing around the fandom and maybe connecting with the idol on Weverse or Berriz.`
  4. **Closing Note**:
     - `Just getting started!\n More AI projects and vibe coding experiments are on the way.`
  5. **Footer**
- **Media URLs (`alt=""` on all)**:
  - Card 1 hero: `https://framerusercontent.com/images/ek4LMrsM4uK3xrZHFOXy5meY0.png?width=3070&height=1526`
  - Card 1 tool icons (`24×24`): `zDLV3ibfTQuXKBXQriJNMWVqk.png?width=512&height=512`, `UlaEaGZ6qCbBNNqAtVIm8DAGD60.png?width=512&height=512`, `E1aiEYRJgXl0u5nLGsQn3GaMOk.png?width=512&height=512`
  - Card 2 hero: `https://framerusercontent.com/images/3CL2dREAYBwjTFR21AiEIrI.png?width=2348&height=1298`
  - Card 2 tool icons (`24×24`): `zDLV3ibfTQuXKBXQriJNMWVqk.png?width=512&height=512`, `7f5YP6q2ByldLJ8Vc0gF6ekZzI.webp?width=602&height=607`
  - Card 3 hero: `https://framerusercontent.com/images/WpOr8XU2M6CARpsaNke8bRtvlA.png?width=2160&height=1200`
  - Card 3 tool icon (`24×24`): `https://framerusercontent.com/images/7f5YP6q2ByldLJ8Vc0gF6ekZzI.webp?width=602&height=607`

---

### Page 3: `/about-me`
- **Screenshots**: `/Users/sylvialeung/.gemini/antigravity/brain/9599710b-9701-4d3d-b58d-9321f98a7131/browser_sandbox/screenshots/step_39_shot_1.png`
- **Structure & Verbatim Copy**:
  1. **Header Navigation**
  2. **Intro & Portrait**:
     - Heading: `Yaho ~ I'm Sylvia Leung.`
     - Copy: `I’m a UI/UX designer with 5+ years of experience crafting mobile apps, websites, and enterprise platforms. My design approach is rooted in user empathy, structural thinking, and business viability.\n\nAs a designer, I bridge the gap between user stories and strategic product solutions. Lately, I’ve been diving into vibe coding and product management to build delightful, interactive experiences and tools.`
  3. **Work experience**:
     - Heading: `Work experience`
     - `Based in Hong Kong`: `Banclogix` | `UX designer` | `2025  - 2026` | `Designed and improved an AI-powered Dealing & Treasury Management platform that monitors treasury workflows and supports liquidity decision-making.`
     - `Based in Taiwan`:
       - `CXC Studio` | `UX designer` | `2023 - 2025` | `Lead the payment standardisation that rolled it out across 3 in-house  products.Mentored new designers and tracked team progress closely`
       - `Funpodium` | `UX designer` | `2021 - 2023` | `Lead app redesign, achieving 70% user satisfaction with the new interface and improving overall usability.`
       - `ecloudvally` | `UX designer, BA,\nmarketing` | `2019-2021` | `Designed and launched a cloud-based data lake MVP, Prepared tailored pitch materials by researching industry trends and proposing cloud solutions`
  4. **My Value**:
     - Heading: `My Value`
     - `Be Empathy`: `As a UX/UI designer, I balance user needs and emotions with PM and developer constraints to deliver intuitive, feasible solutions.`
     - `Learn and Be Curious`: `I continuously stay updated on industry trends and actively collaborate with peers and stakeholders to exchange insights and challenge assumptions.`
     - `Insist on the Highest Standards`: `Focused on detail, aesthetics, and usability, I run rigorous design QA to deliver exceptional user experiences.`
  5. **My Little thing** (7 fanned photo cards):
     - Heading: `My Little thing`
     - Copy: `Outside of design, I’m usually illustrating daily life and food, hunting down great croissants and handmade coffee, planning my next journey, taking online courses, or experimenting with a new creative hobby—not always successfully!`
  6. **Footer**
- **Media URLs**:
  - Intro portrait (`alt=""`): `https://framerusercontent.com/images/d89Fx6WmHqCTsh3xKGBE3jzofA.png?width=862&height=924`
  - Peace-sign sticker (`alt=""`): `https://framerusercontent.com/images/crF0ZLK9WCV5F7noqsSh6hWBCug.png?width=151&height=176`
  - `My Little thing` fanned cards:
    - `alt="Card 1"`: `https://framerusercontent.com/images/xzhCf8pglYwKdQzPMWBR971KHp0.png?width=1140&height=1334`
    - `alt="Card 2"`: `https://framerusercontent.com/images/aiEI65Spn4BEjLta7HlQcQFvHg.png?width=778&height=1022`
    - `alt="Card 3"`: `https://framerusercontent.com/images/iWLNx13muebM0yxrxJ1bIQ0iw.png?width=770&height=1116`
    - `alt="Card 4"`: `https://framerusercontent.com/images/xlcuBOtVbGjr2uXPM8RncszxIw.png?width=776&height=1094`
    - `alt="Card 5"`: `https://framerusercontent.com/images/SFbSBY4JXVlUJrWpk7CwAFOJk.png?width=766&height=1144`
    - `alt="Card 6"`: `https://framerusercontent.com/images/m33qoCBA6Yex64E663Ifp582c.png?width=776&height=1044`
    - `alt="Card 7"`: `https://framerusercontent.com/images/9cNTWhpmVv14mJjbQm8hKoiE7g.png?width=1004&height=1318`

---

### Page 4: `/lemon-head`
- **Screenshots**: `/Users/sylvialeung/.gemini/antigravity/brain/9599710b-9701-4d3d-b58d-9321f98a7131/browser_sandbox/screenshots/step_43_shot_1.png`
- **Structure & Verbatim Copy**:
  1. **Header Navigation**
  2. **Intro**:
     - Eyebrow: `My Illustration`
     - Heading: `Lemonhead`
     - Copy: `Lemonhead is a sea otter who accidentally drifted from the ocean into the city.\n\nTogether with Mr. Chang and the mountain genie Gumi, he runs the "Anything I Can Help" business to help locals try new experiences, like eating spicy curry or exploring forests.\nStep by step, Lemonhead learns that discovering new things is always better together.`
  3. **Main Character**:
     - Heading: `Main Character`
     - Characters: `Lemonhead`, `Genie`, `Mr. Chang`
  4. **Illustration Categories (4 full-width feature blocks)**:
     - `Illustration Zine`: `Creative works from the Lemonhead universe, travel comic strips, and casual daily sketches.`
     - `100 Taiwanese Taste`: `An illustrated record celebrating meaningful local dishes collected during my 10+ years residing in Taiwan.`
     - ` Sticker`: `Fun, expressive digital stickers created for seamless chat integration across LINE and WhatsApp.`
     - `Hong Kong Bun`: `A personal art collection honoring traditional Hong Kong breads and pastries.`
  5. **Daily drawing Gallery**:
     - Heading: `Daily drawing Gallery`
     - 3×4 grid of 12 square/landscape illustrations
  6. **Footer**
- **Media URLs (`alt=""` on all)**:
  - Hero: `https://framerusercontent.com/images/BghGwcHAaMmU0af4ZFDHiKEqmhA.png?width=1275&height=1300`
  - Main Character (`200×200`): `HlHlc9HfTUAjUrLymetXIiMrwF0.png?width=480&height=420`, `VOh0UYbGqCVIIKYeXWXFwV28F0.png?width=404&height=364`, `TzZ8v3PPeWQbnvCGHWUJtaECWv8.png?width=1308&height=1038`
  - Category Banners (`1080×600`): `uAQPMComDsOZd3Tq7fh61rFpu0.png?width=2160&height=1200`, `YHQCTvb1eXlRDO3DYXU872cGIY.png?width=4320&height=2400`, `uIvwRnl2yUuvjTnxYGOM3JRnLI.png?width=4320&height=2400`, `Ii47pJuBuJsZQWHPh8W9qs2n6c.png?width=4320&height=2400`
  - Daily drawing Gallery (12 items): `00BBrpaZ3zpbA8PnGfVrqWXEvDI.png`, `e8sG5qextTuQhKDoL73tLmf0eE.png`, `OjFBOI1DiFjacYdPBP9wdmOqNbQ.png`, `AfRa2lGRAVW77twUIdO66vbXlus.png`, `GvZT5BlqrF2yM8Mdsz0kVOabEQ0.png`, `757hW3cXQaZTUtJDtwRBqg9ZGQc.png` (`800×800`), `YXlUilY93CDknoOU0Qqn2dnLOK4.png?width=1884&height=1478`, `0ZV7lcQJlMemNUHJNuMN27W8mHc.png?width=1920&height=1474`, `9RmWHwrHxODvqmMpaR11mGfjAM.png?width=3543&height=2528`, `ZQzaek1kgCU8lxSyTXtNsrnDLew.png?width=1484&height=1466`, `ck16WD3O9Jy83L8dfZFzjLgmLHQ.png?width=1472&height=1456`, `NTSySkK2OGpBFLqP4XyiZ2h8xf4.png?width=1470&height=1466`

---

### Page 5: `/ai-mission`
- **Screenshots**:
  - Top: `/Users/sylvialeung/.gemini/antigravity/brain/9599710b-9701-4d3d-b58d-9321f98a7131/browser_sandbox/screenshots/step_45_shot_1.png`
  - Mid / Carousel: `/Users/sylvialeung/.gemini/antigravity/brain/9599710b-9701-4d3d-b58d-9321f98a7131/browser_sandbox/screenshots/step_45_shot_2.png`, `/Users/sylvialeung/.gemini/antigravity/brain/9599710b-9701-4d3d-b58d-9321f98a7131/browser_sandbox/screenshots/step_60_shot_1.png`
  - Bottom: `/Users/sylvialeung/.gemini/antigravity/brain/9599710b-9701-4d3d-b58d-9321f98a7131/browser_sandbox/screenshots/step_45_shot_3.png`
- **Structure & Verbatim Copy**:
  1. **Header Navigation**
  2. **Case Study Header & Hero**:
     - `<h2>`: `Streamlining Workflow Management for Treasury Operations`
     - Metadata (3 columns): `Role` / `User interview, mockup flow, Prototype` | `Team` / `Product manager, Sales, Operation, Compliance` | `Timeline` / `2025 Oct -Nov`
  3. **Background**:
     - `<h3>`: `Background`
     - Copy: `Dealing and Treasury Management System (DTMS) is an FX company's internal platform designed to manage daily missions and tasks across different roles — Operations, Sales, and Compliance. Our team was responsible for revamping the entire feature to streamline the experience and boost efficiency.`
  4. **Result**:
     - `<h3>`: `Result`
     - Bullets: `Redesigned the table architecture and reducing data noise and cognitive load for 3 teams.` / `Increasing end-to-end task status visibility across complex multi-step FX operations` / `Save time and speed up the Operational Task`
  5. **Design process**:
     - Eyebrow: `Design process`
     - `Focus Interview`: `The Product Manager and I conducted 3 focus group sessions with our main user groups — Operations, Sales, and Compliance. We explored their daily workflows within AI Mission, identified pain points, unmet needs, and aspects that were working well.`
     - `Define problem`: `After reviewing the interview findings, we identified several key problems in the current AI Mission experience.`
       - `Information Architecture Failure: The default view lacked hierarchy and role-awareness.`
       - `Broken Search & Filter Model: Users had no effective way to locate specific missions.`
       - `Visual Noise & Low Signal: Low data density and poor layout structure forced excessive scrolling.`
     - `User journey` (section heading + diagram image)
  6. **New Design**:
     - Eyebrow: `New Design`
     - `Restructure mission Information`: `Restructure the information from top to down: mode switch, customise view short cut, table control,  data table`
     - `Customized View`: `User interviews across three key roles revealed contrasting data requirements: Sales needs a high-level view of overall progress, while Operations focuses on individual tasks. We introduced customizable views to tailor data displays to each user group's primary focus.`
     - `Filter , edit column and group by`: `To maximize table flexibility, data controls such as Filter, Group By, and Column Customization play a critical role. They empower users to effortlessly curate their views by stripping away irrelevant data and tailoring the table layout to their specific operational needs.` *(Includes interactive 3-slide carousel)*
     - `Full picture of the mission`: `We replaced the side panel with a spacious full-page detail layout. This redesign elevates key task metadata and introduces an interactive visual workflow diagram, giving users instant visibility into overall progress and task status.`
  7. **Reflection**:
     - `<h3>`: `Reflection`
     - Copy: `Working on an internal platform taught me that enterprise UX is all about speed and operational throughput. Every second saved in search, table filtering, or navigation scales directly across an employee's workday. Plus, having direct access to internal users created an incredible feedback loop—allowing me to gather candid insights quickly and iterate on the product with agility.`
  8. **Footer**
- **Media URLs (`alt=""` on all)**:
  - Hero: `https://framerusercontent.com/images/UGFHBUn8G7G1yEvor6PhBXw7l0.jpeg?width=2000&height=1500`
  - Focus Interview (3-col): `rtEMKy9EN9NqDQgo3Y3X9US6lA.png?width=2382&height=1461`, `KLiVtQw6OdRo9qvDU4BWpwbdAI.png?width=1286&height=996`, `O1u2ugtvUZMZMO3jJtbhBNhlu4k.png?width=1036&height=1036`
  - User journey: `https://framerusercontent.com/images/dwkU0IDr3AI41kEoq7o7s0X8GII.png?width=5256&height=2284`
  - Restructure mission Information: `https://framerusercontent.com/images/oQpakZNQ5bIkn4iYSqUDPcoMeas.png?width=4320&height=2400`
  - Customized View: `https://framerusercontent.com/images/9tofUPGmjDhtzmeajlcVrjqNOg.png?width=4320&height=2400`
  - Carousel Slides (`Filter , edit column and group by`): `AQewdQguP2IRr5C2AIdopisHU.png?width=4320&height=2400`, `ri32H6S5xzouaz134c0SFTbVU.png?width=4320&height=2400`, Arrow icon `6tTbkXggWgQCAJ4DO2QEdXXmgM.svg` *(Note: 3rd carousel slide slot has an empty/unloaded `<img src="">`)*
  - Full picture of the mission: `https://framerusercontent.com/images/QztDPOH5wNosxXZzmYrqVnjGEcs.png?width=4320&height=2400`

---

### Page 6: `/ai-slot`
- **Screenshots**: `/Users/sylvialeung/.gemini/antigravity/brain/9599710b-9701-4d3d-b58d-9321f98a7131/browser_sandbox/screenshots/step_49_shot_1.png`, `step_49_shot_2.png`, `step_49_shot_3.png`
- **Structure & Verbatim Copy**:
  1. **Header Navigation**
  2. **Case Study Header & Hero**:
     - `<h2>`: `Personalizing Casino Content with AI Recommendations`
     - Metadata: `Role` / `Design, Prototype` | `Team` / `Product Design, BA, FE , BE` | `Timeline` / `2024 - 2025`
  3. **Background**: `The brand is an well-established online gambling and sports betting platform, known for its variety of services across casino games. Now, more companies in the slot game industry are adopting AI-powered recommendation systems because of their ability to significantly enhance user engagement, satisfaction, and profitability.`
  4. **Result**:
     - `Reducing discovery friction and helping players effortlessly navigate massive game catalogs`
     - `Accelerating player decision-making speed by optimized detail sheets with transparent key metrics (RTP, Volatility)`
     - `Re-engaging users and driving sustained platform play-time.`
  5. **UX audit**: `In step 2 , I break down the complete gaming journey into 6 stages where pair with the action and pain point user may face. This framework would be a essential skeleton for further analysis.`
  6. **Competitor survey**: `I picked 5 competitor sites and captured valuable concepts, innovative features, and user-centric designs.`
  7. **Ux Strategy**: `The following some of the interesting insight i have found.`
  8. **IA Chart** (heading + diagram)
  9. **Design pattern and New design** (heading + 4 full-bleed `1440px` showcase screens)
  10. **Reflection**: `This project was my first experience working with AI-driven recommendations and offered me a deep understanding of both design and research processes. I feel grateful that earning the AWS Big Data Certification provided me a solid concept in data-driven product. This knowledge made it easier to understand the mechanisms behind recommendation systems and the integration into the user experience.\n\nMoreover, I gained teamwork skills during this project. Several stakeholders were involved, including the project management team, SEO team, and product marketing. This cross-functional collaboration required reviews of the mockup details and discussions about data feasibility. Our design managers made multiple revisions throughout the process to perfect the model flow. This iterative approach meant that the design changed significantly over time. In order to navigate these changes, I learned to maintain flexibility, not only in design execution but also in my mindset. I have tried to adopt the growth mindset, as it allowed me to view each iteration as an opportunity for improvement rather than a setback.`
  11. **Footer**
- **Media URLs (`alt=""` on all)**:
  - Hero: `6mDpHYJZVLA4kWSlFIFfTECConk.png?width=2932&height=2188`
  - UX audit: `fUYoAkkyTyPEQW1SlZLWvRP7hoQ.png?width=3724&height=1962`
  - Competitor survey: `e2aL9NwZLqI0934aICYaf0ZrSBA.png?width=4096&height=944`
  - Ux Strategy: `uaqxNBWrHneM9XVqErWvNhVyM0.png?width=4018&height=1689`
  - IA Chart: `UHaqgJe4cDepYv9rUngNPdVGM.png?width=2568&height=1954`
  - Design pattern & New design (5 images, last 4 full-bleed): `w84ZnCguU4v3T6qjdtEjxI076o.png?width=3730&height=2088`, `WieLPoE5Qwq0KXi6P19MAeEQAw.png?width=2019&height=2923`, `VEQ7qIgEoleBP8G8XcDEILs9A.png?width=2020&height=1875`, `ZcXqdYNmZ6pBlQSV9vEVT8pYFNQ.png?width=2020&height=1875`, `HIrhbnvGTbvj9efJuUwPBvyjzI.png?width=2019&height=1875`

---

### Page 7: `/game`
- **Screenshots**: `/Users/sylvialeung/.gemini/antigravity/brain/9599710b-9701-4d3d-b58d-9321f98a7131/browser_sandbox/screenshots/step_51_shot_1.png`, `step_51_shot_2.png`
- **Structure & Verbatim Copy**:
  1. **Header Navigation**
  2. **Case Study Header & Hero**:
     - `<h2>`: `Redesigning an Gaming Platform from 0 to 1`
     - Metadata: `Role` / `mockup flow, prototype, design system` | `Team` / `Product manager, Sales, Operation, Compliance` | `Timeline` / `2021 -2022`
  3. **Background**: `The online gambling company offers sportsbooks and online casinos through their app, which has existed for over a decade. It requires a redesign. I worked closely with PO, marketing, researcher and engineers. I was responsible for the end to end UX and UI design, from defining the problem to deliver the final visual artefact. Our team aim to build 2.0 app which bring a brand new visual, structure and experience for members.`
  4. **Result**:
     - `Over 70% user satisfaction rate for overall UI and money management in post-launch surveys.`
     - `Simplifying core monetary journeys and giving users seamless control over their financial activities.`
     - `Boosted user engagement and sense of ownership by designing  "My" feature with  personalized recommendations,`
  5. **UX audit**: `UX audits are like health checkups for apps to ensure that users can easily access content, complete tasks, and find information. I have analyzed all the pages and identified UX problems based on the 10 Usability Heuristics of Jakob Nielsen.`
  6. **Competitor Survey**: `Studying the user experience (UX) of our competitors can be instrumental in gaining insights from both their successes and mistakes, allowing us to pinpoint areas for improvement within our own product. For example, we have observed that our competitors have strategically positioned the game category tab to the left side of their home page, facilitating easy game switching for members with just a few clicks.`
  7. **Design Goal**:
     - `Improving the UI/visual design and showing more structured information will enhance the gaming and banking journey.`
     - `Personalise self-related content to ensures that member receive relevant information, increase their engagement with the app.`
  8. **Design principle**:
     - Intro: `The following principles are what I complied when I was designing the brand new app.`
     - `Consistency`: `In order to support scalability, I define core elements - colours, font families, and sizes, spacing - to apply in common UI components,`
     - `Localisation`: `The target market of the product is mainland China. I would ensure that using colour, wording and format is culturally appropriate.`
     - `Delightful Experiences`: `I created illustrations and characters to create emotional connections that can evoke positive emotions and foster user satisfaction.`
  9. **Workflow**: `The following outlines the workflow for the entire redesign process, which encompasses three main stages: planning, development, and post-launch.\nAs a UI/UX designer, I collaborate closely with all team members throughout each phase. During the planning stage, I brainstormed design solutions based on research findings and created comprehensive UI flow documents detailing visual and interaction elements for the app. In the development phase, I conducted design quality assurance (QA) checks to ensure that all visuals align with our expectations. Following the launch, I generate enhancement ideas to optimize future iterations of the app.`
  10. **Bank related function centralisation**: `The banking feature is one of the most crucial journeys within this app since it enables members to deposit and withdraw money directly from the application. Currently, "deposit," "withdrawal," and "transaction records" are segregated across different pages. In order to streamline these functions, we introduce a "Bank" page, serving as a centralized hub for all financial activities and features, providing members with convenient access to their financial information.`
  11. **Light mode and Dark mode**: `In order to give all control, we support light and dark modes for members to switch their appearance in different environments.`
  12. **Personalise content**: `Personalization is offering recommendations for games that are pertinent to a player’s circumstances and specific needs. ”My” page, where contain latest hot event, mini game, instant notification and preferred promotion event, give member a sense of ownership and belonging by providing only the content they specifically request.`
  13. **Survey feedback**: `The following survey report was compiled by an in-house researcher. Following the initial launch of the 2.0 app, over 70% of users expressed satisfaction or high satisfaction with the user interface and money management function. However, we still have concerns regarding lagging issues, vendor webview display, and potential legal matters.`
  14. **Reflection**: `It has been a productive year working with a well-organized team consisting of researchers, project managers, developers, and QA professionals. Despite delivering an incredible product, we are still encountering some challenges. For example, we have some ideas that cannot be implemented due to lack of API support.\n\nAdditionally, through the intensive design workflow experience, I have honed my design skills, become more adept at generating solutions, gained a deeper understanding of the industry, and improved my communication effectiveness.`
  15. **Footer** *(social links have empty `href=""` on this page)*
- **Media URLs (`alt=""` on all)**:
  - Hero: `deyk2QuPYDEuahZ0va0AF4QhKmc.png?width=3045&height=2283`
  - UX audit: `rz99vZnkDPerZAiKWL1AwpKjI8.png?width=3117&height=1785`
  - Competitor Survey: `a9030Y6T2raVL9cf2zygKoZlG0.png?width=3117&height=1500`
  - Design principle (3-col): `6mFADj7I8aIKk4gZKg11z6BwUck.png?width=1530&height=908`, `IhXNh0V27ux3tL5Mrm98zIAwPaI.png?width=999&height=508`, `CeU2011XTgeWiBy8CtQrrFXyvUg.png?width=999&height=508`
  - Workflow: `NCXWI9X8choOYePvi9RPHPIrfI.png?width=3762&height=1940`
  - Bank centralisation: `Yq6c59GOebI2j18RCjjPgqdpGo.png?width=4096&height=2186`
  - Light & Dark mode: `lBI9d1kgSTBcPRE4cw2KiSnu6F4.png?width=4096&height=2088`
  - Personalise content: `zrzjqbHYC3JL3M8Vn4tifPBUXrY.png?width=4096&height=2088`
  - Survey feedback (2-col): `1q6pvN2N58KORKiTSGS9ycIO4.png?width=2040&height=1304`, `ADSw4vEzWYG0wPfzfMPxtRTm5GA.png?width=2040&height=1304`

---

### Page 8: `/muji`
- **Screenshots**: `/Users/sylvialeung/.gemini/antigravity/brain/9599710b-9701-4d3d-b58d-9321f98a7131/browser_sandbox/screenshots/step_54_shot_1.png`, `step_54_shot_2.png`
- **Structure & Verbatim Copy**:
  1. **Header Navigation**
  2. **Case Study Header & Hero**:
     - `<h2>`: `Rearchitecting the E-Commerce Experience for MUJI Passport`
     - Metadata: `Role` / `Design, Prototype` | `Team` / `Researcher, Designer` | `Timeline` / `2022`
  3. **Background**: `"MUJI passport" is a free smartphone application designed to collect miles, use shopping coupons, and access information about MUJI anytime and anywhere.It provides news and store information to enable a more convenient shopping experience\nIn this project, I worked with a researcher who help to conduct the research section. We aimed to enhance customer engagement through personalise content and improved usability problem for rebuild the IA meet the needs of users.\n\nThis project is a personal project serving the e-commerce industry and is not a real product.`
  4. **Result**:
     - `Driving higher user engagement and promo visibility by personalized discovery and coupon awareness`
     - `Reducing decision fatigue for online-to-offline shoppers by rebuilding the stock lookup flow`
     - `Simplifying member tracking by consolidating purchase and history records`
  5. **Design process**:
     - `Survey`: `I collected 27 comments from app store and google play and separated reviews into 12 categories. The most reported problems are display problems, followed by problems with member accounts and search functions.`
     - `Focus Group`: `Interviewee : 4\nLocation : meeting room\nTime : 1 hour\nA focus group, is used in usability and user research to collect the opinions of a group of users,  aim to assess user needs, pain points and feelings of Muji passport. The people who often purchase Muji products and ever use Muji passport are chosen as interviewees.\nThe lack of coupon notifications is one of the pain points for users getting disappointed when coupons expire. Users also mentioned that purchase records are not easy to find, and grouping with membership barcodes is nice.`
     - `Persona` (heading + 2 persona images)
     - `Design system`: `After confirming the mood board, I creating style and component which build on to create a consistent user experience`
  6. **New design**:
     - Intro: `According to the feedback from focus group, i enhanced 4 journeys : Reading Muji article, searching product, inventory checking and purchase record checking.`
     - `Read Muji article and add to my favourite `: `The home page of an application is the first page that users see and it should display valuable content to them. I suggested replacing the "all" tab with a "recommended" tab in the tab bar to push the most relevant content to users. Based on feedback from users, coupons are highly important to them. Therefore, it would be better to display coupon notifications on the homepage so that users can be aware of when their coupons are going to expire.`
     - `Search for a product`: `Since only the product name appears after users search in the recent app, I would prefer additional information that aids users in selecting the product. Therefore, I have included images and prices, which are easier to recognize and more intuitive for users.`
     - `Check inventory`: `In the recent app, members can view the inventory from the product detail page. However, the content is messy and the pop-up is too small for users to view. I not only redesigned the product and inventory information to make it more readable and neat but also fixed the call to action button to the bottom of the screen for easy access. Moreover, It is a replenishment notification that will send message to users if the product is\nrestocked.`
     - `Purchase record`: `In the recent app, purchase records and mile records are displayed on separate pages. However, I have consolidated them into a single page since they both represent user activity records. On this combined page, users can conveniently access the details of their purchases alongside their mile records.`
  7. **Mockup flow and prototype**:
     - Copy: `Here are the mockup flow and prototype, which effectively explain the details and interactive elements during development.`
     - 2 linked image cards:
       - Figma Prototype (`https://www.figma.com/proto/CE0tJiy1Tzq2L2yRQB1siO/Muji-redesign?node-id=0-1&p=f&viewport=42%2C259%2C0.06&t=nKMzMncRIZ7KbhBD-0&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A34&show-proto-sidebar=1`)
       - Whimsical Flow (`https://whimsical.com/muji-redesign-mock-up-flow-Mukpgr5FYGm5MmVn4TZ97C`)
  8. **Reflection**: `This is one of those side projects I spend time working on after get off work . I collaborated with a researcher and conducted interviews alongside me. Moreover, I am grateful to my colleagues who participated in the interviews, as they provided valuable insights that served as crucial clues for brainstorming and validating the design.`
  9. **Footer**
- **Media URLs (`alt=""` on all)**:
  - Hero: `9QZI9DloUtfPWRxcnRpra3WOsE.png?width=4202&height=2334`
  - Survey: `TgCUihz7zXBi2eeQMzG5W1mp78A.png?width=1440&height=974`
  - Persona (2 images): `8SKGjtG5Pai4txOfBCcxoPAMJOU.png?width=1414&height=782`, `sMuWvaHBLuX6AGJaKkAp8XhM7I.png?width=1045&height=401`
  - Design system: `QgtqXsxeFsGsP4bJSymX67jwxaQ.png?width=3117&height=1776`
  - New design intro / flow: `bpQbxP502QsUsGIYawTZooTfH4.png?width=1808&height=1040`
  - 4 Journey showcases: `495m73p65fMfYkJh7EwK011J8.png?width=2078&height=1200`, `b8QbqkKnGucyiblJlvdrw7IN5w.png?width=2078&height=1200`, `1k2epCexIePUYJecInqVgHvJ1hs.png?width=2078&height=1200`, `mYrYJqKzMADmqnPrJEAFmrwczQ.png?width=2078&height=1200`
  - Mockup flow & prototype cards: `S7SxkdP1zsBosPyTIY5DeKE1c.png?width=1200&height=786` (Figma link), `MMzZx1yA3kJurdJBK8mntWj0I.png?width=1638&height=1340` (Whimsical link)

---

### Page 9: `/filter-usability`
- **Screenshots**: `/Users/sylvialeung/.gemini/antigravity/brain/9599710b-9701-4d3d-b58d-9321f98a7131/browser_sandbox/screenshots/step_56_shot_1.png`, `step_56_shot_2.png`
- **Structure & Verbatim Copy**:
  1. **Header Navigation**
  2. **Case Study Header & Hero**:
     - `<h2>`: `Optimizing E-Commerce Discovery Through Filter Usability Testing`
     - Metadata: `Role` / `Usability test` | `Team` / `Self project` | `Timeline` / `2024`
  3. **Background**: `When considering illuminating the most crucial aspects of paving Product Listing Pages,  I would prefer to start with one of the most serious components : FILTERS.\n\nFilters help users navigate through extensive product catalogs by narrowing down options to match their needs. Therefore, users can quickly find specific products without browsing through irrelevant items, saving time and effort.`
  4. **Overview of the case study**: `This case study explores and compares two filter methods in-depth to identify the best practice and uncover valuable UX insights. Through this analysis, we aim to understand which approach delivers a better user experience and why.`
  5. **Filter type**:
     - `Filter 1 : show the filter categories`: `In this filter type, users first select a filter category and then choose specific options to filter the content. This type is widely used across various interfaces, including products, history tracking, e-commerce, and food delivery apps."`
     - `Filter 2 : Show the filter options`: `In this filter type, hot search tags are typically placed at the top to allow users to quickly filter the content below. This type is commonly seen in food delivery and e-commerce apps, though it is not as widely adopted as the first filter.`
  6. **Objective**: `Determine which filter method provides a better experience in ease of use, efficiency, and satisfaction.`
  7. **Methodology**: `Usability Testing using Maze and measure performance` / `User interviews to collect the feedback of using two filter`
  8. **Prototype and Task given**: `User need to conduct two testing and both was asking to find 'new candy products' (糖果類的新品) :\nFilter 1 :  navigate through the categories 'Type' (類型) and 'Features' (特色) to filter the content.\nFilter 2: Users click 'New Products' (新品) from the top row, then open a filter sheet to select 'Candy' (糖果)."`
  9. **Result (`Overview from Maze`)**:
     - `Avg. duration`: `Filter 1  : 29.9s` | `Filter 2 : 44.8s`
     - `Misclick rate`: `Filter 2 : 31.3%` | `Filter 1  : 64.1%`
     - `Success Metrics`: `Filter 1  : 42.9%` | `Filter 2 : 50%`
     - `Avg. time on screen :`: `Filter 1 :13.1 s` | `Filter 2  : 8.3 s`
  10. **Expected Path Analysis**:
      - `Percentage of success means participants who successfully moved to the next screen.`
      - `Filter 1 result :` | `Filter 2 result :`
      - `Filter 2 demonstrated a higher success rate for selecting the first option, as users could directly access the 'New Product' (新品) option located at the top of the interface.\n\nIn contrast, Filter 1 achieved a 100% success rate for selecting the second option, as 'Candy' (糖果) was not available in the top row in Filter 2. Users who successfully navigated the first option in Filter 1 were also able to intuitively proceed to select the second option.`
  11. **Feedback**: `I asked the 4 interviewee about which filter method is more convenient for you, the followings are their feedback.`
      - `Interviewee A:`: `Prefers Filter 2 because they often select "new products" when shopping online.` / `Familiar and comfortable with this filtering method.`
      - `Interviewee B:`: `Consider both filters as useful but for different contexts.` / `Filter 1: Preferred when they know what they want to buy` / `Filter 2: Ideal for browsing without a specific purpose`
      - `Interviewee C:`: `Logical preference aligns with Filter 1, as they usually think by "sweet first" and then "new products."` / `Views Filter 1 as more in line with her thought process.`
      - `Interviewee D:`: `Prefers Filter 2 for its ability to display popular options (e.g., "new products") prominently at the top.`
  12. **Conclusion**:
      - `Filter 2 feels intuitive and familiar to users accustomed to seeing "new products" as a primary option, but we also can consider to use different filters in different Scenarios.`
      - `Filter 1 is better for structured, purposeful browsing with a focus on efficiency and accuracy.`
      - `Filter 2 is better for casual browsing and situations where showcasing popular or trending items is essential.`
  13. **Recommendation**:
      - `Consider combining  both filters to a hybrid solution`
      - `Place popular search options or high-priority products, such as "New Products" or "Hot Products," prominently at the top of the interface. Meanwhile, it will provide a well-structured filtering system for users to explore specific categories and ensure both casual and purposeful browsing needs.`
  14. **Reflection**: `Designers often face the challenge of determining which UI design is more suitable for users and need to explain their decisions to stakeholders. However, in workplace settings, usability testing is often overlooked due to its time and resource costs. so that I was excited to conduct this test comparing two filter types. My goal was to understand user insights about their experiences and preferences when interacting with the two filter types.\n\nMoreover, this experience also gave me the opportunity to use Maze, a highly effective tool for usability testing. Using Maze allowed me to sharpen my skills in creating and evaluating usability tests. This practical experience not only deepened my understanding but also equipped me to implement these methods more effectively in workplace, especially when time and resources are limited.`
  15. **Footer**
- **Media URLs (`alt=""` on all)**:
  - Hero: `fLj3iKqjdfpSFdfRPEPek6d0Z78.png?width=2932&height=2188`
  - Filter 1 & 2 examples: `j12gehXHPhsbnZ0O1FhcxP7DhKo.png?width=4081&height=2550`, `sCapATKsrHotuX1ucjfcUSfbmEM.png?width=4076&height=2550`
  - Maze / Task & Overview visuals: `UFGfVYgjVhwwiV39RpJGeImnIM.png?width=3614&height=2188`, `vgm9coswtrWiQOdl0Stb0qReZA4.png?width=4088&height=2107`
  - Prototype phone screens: `UbEeLsTXnyomOrZLtWbLbfUCA.png?width=800&height=1712`, `F54Pl6Q6pBb5hHBetk7N3b1yVs.png?width=800&height=1712`
  - Maze heatmaps / path charts: `Dqs1bely1P7aipH9O8IqDcribDA.jpg?width=1319&height=1012`, `ukMbDQrsm1EA2QLc2Fr6x4dNang.jpg?width=1321&height=1012`, `8KgDaa8juuL7Mr1W0si85IbPI.jpg?width=2099&height=1012`
  - Conclusion / Recommendation diagrams: `ZkzJCyfdWvNb3YN8WO4eX5Ofnuo.png?width=1000&height=178`, `sWSw2FIwj2ANVaZl1jM69KI4is.png?width=1000&height=180`, `fu0TptXn0e4rdCEj0zeBhKyMrNs.png?width=1500&height=716`

---

### Page 10: `/graphic-design` *(discovered via `sitemap.xml`)*
- **Screenshots**: `/Users/sylvialeung/.gemini/antigravity/brain/9599710b-9701-4d3d-b58d-9321f98a7131/browser_sandbox/screenshots/step_73_shot_1.png`
- **Structure & Verbatim Copy**:
  1. **Header Navigation**
  2. **Intro**:
     - `<h2>`: `Design Hydra: A Multifaceted Creative power`
     - Copy: `As "The Design Hydra," I am a versatile designer with skills in multiple areas - illustration, graphic design and editorial design. Each aspect of my design experience contributes to a cohesive, creative powerhouse, capable of tackling challenges from every angle.`
  3. **2×2 Project Grid** (each card has image link + `"View Project"` link):
     - `Lemon Head - Journey Series` | `illustration` | `View Project` -> `./`
     - `Lemon Head` | `IP character design , illustration` | `View Project` -> `./lemon-head`
     - `Editorial design` | `Book , Leaflet, Poster` | `View Project` -> `./editorial-design`
     - `Branding` | `Brand positioning, Logo design , Design system` | `View Project` -> `./branding`
  4. **Contact CTA**:
     - `<h3>`: `Feel free contact me !`
     - Copy: `I'm on the look out for full-time work opportunities and i'd love to collaborate`
  5. **Footer**
- **Media URLs (`alt=""` on all)**:
  - Card 1: `https://framerusercontent.com/images/IfJX8iEf52lhFnfUTuDXcWMkLIw.png?width=1160&height=550`
  - Card 2: `https://framerusercontent.com/images/T4ibrRUdjKGHCIcxN0dTx5aZcls.png?width=1275&height=1300`
  - Card 3: `https://framerusercontent.com/images/zT8LPlJGJhpig3KAtm7uM8IXY.png?width=1712&height=1142`
  - Card 4: `https://framerusercontent.com/images/AIUme97qFZYB2WeFh0AWQTJ1IQ.png?width=1720&height=1344`

---

### Page 11: `/branding` *(discovered via `sitemap.xml` / `/graphic-design`)*
- **Screenshots**: `/Users/sylvialeung/.gemini/antigravity/brain/9599710b-9701-4d3d-b58d-9321f98a7131/browser_sandbox/screenshots/step_75_shot_1.png`, `step_75_shot_2.png`
- **Structure & Verbatim Copy**:
  1. **Header Navigation**
  2. **Intro**:
     - `<h2>`: `Branding`
     - Copy: `Starting from my third year of college, I began to work on piecework project that mainly focused on Corporate Identity Systems (CIS). I was responsible for everything from the initial logo concept to creating a detailed design system that was applied to each brand touchpoint - extension into events, packaging, and other brand materials. This hands-on experience provided me with a solid foundation in maintaining  brand image consistency across multiple platforms.`
  3. **Project 1 — `CXC Studio`**:
     - `Logo design` / `Design system`
     - `Description:\nCXC Studio, is a new company, help brands & businesses gain a competitive advantage in the digital world. As one in-house designer in this company, I in-charged to define the brand position,  design logo and  design system`
  4. **Project 2 — `Tian Cheng Wan Tong`**:
     - `Logo design`
     - `Description:\nTian cheng Wan tong Tea Industry is a company specializing in Pu'er tea, dedicated to selecting and producing high-quality tea, I propose logo design with business card and package mockup`
  5. **Project 3 — `CXC CIN PHOWN Technology co., LTD`**:
     - `Credits : HUANG, FRANK`
     - `Description:\nCXC Studio, is a new company, help brands & businesses gain a competitive advantage in the digital world. As one in-house designer in this company, I in-charged to define the brand position and design logo, business card and more material.`
  6. **Project 4 — `Herb D.C`**:
     - `Credits : HUANG, FRANK`


---
The following is a <SYSTEM_MESSAGE> not actually sent by the user. It is provided by the system as important information to pay attention to.

<SYSTEM_MESSAGE>
[Message] timestamp=2026-12-13T06:59:17Z sender=9599710b-9701-4d3d-b58d-9321f98a7131 priority=MESSAGE_PRIORITY_HIGH content=COMPLETED / TASK_COMPLETED

Continuation of the `https://sylvialeung.framer.website/` audit from `/branding` → `Project 4 — Herb D.C` onward (all `framerusercontent.com/images/<id>` listed as image IDs):

---

### Page 11: `/branding` (continued from `Project 4 — Herb D.C` → `Credits : HUANG, FRANK`)
- **Project 4 — `Herb D.C` (rest of verbatim copy)**:
  - `Description:`
    `Help Herb D.C. to build up branding including logo design, package design and business style`
  - `Herb D.C. branding position`
    `From ancient times to the present, both locally and globally, essential oils have a long history and symbolize a holistic approach to well-being. Herb D.C. builds on herbal essential oil technology, using traditional Chinese medicinal ingredients from Herb D.C. to extract essential oils and enhance the experience of Chinese medicine through herbs, essential oils, and meridian therapy. The brand’s philosophy is reflected in its logo design, which is developed through an analysis of essence, value, uniqueness, positioning, and discussion. These key concepts are then transformed and interconnected to create a meaningful visual identity.`
  - `The following are 4 logo design proposal`
  - `Logo Design 1: Safe Research, Safe Use, Nurturing Life`
  - `Logo Design 2: Natural Ingredients, Essential Oil Extraction, Meridian Circulation`
  - `Logo Design 3: Preserving Ancient Chinese Medicine, Expanding Domestic & International Markets`
  - `Logo Design 4: Eastern Medicinal Oils, Western Market Expansion (Finalized)`
  7. **Footer** (shared `LET'S CONNECT`)
- **Media Image IDs (`alt=""` on all, `https://framerusercontent.com/images/<id>`)**:
  - CXC Studio (3×480px tiles): `nFqxYhdBGbErKcfjkLKkUrAmW0s.png`, `087ggXwZ4uwuQX0RzyVGN9Lxn8.png`, `TPDaTxP0RiIvlS5ZRhGO7WWtA.png`
  - Tian Cheng Wan Tong (3×480px tiles): `A33AQVFIK2DO0JNN2akyqqAnno.png`, `0zmfrdsqPekZFMK4RsxXB91I.png`, `stU8FKXz8nDHUT7Ka55u0VEE4AE.png`
  - CXC CIN PHOWN (1440px full-bleed): `Eu6r2byzCpdRu7qDp80LMYn0CHs.png`
  - Herb D.C (6 images): `DfTEfJ0eqNd7WoKFtjKzUmH0c.png`, `rsz1WmsJpKiaDBEYTkzIzpH1k.png`, `3ZRVchn1Wb5qYnv3KSZOtrW8xNY.png`, `78ud1Ey6srlB0svbp7alvvm768.png`, `PNnYZnmlArXt01TwYja9wUEHs.png`, `QD5bpngdNI5on5SxEvVo6AprcxM.png`

---

### Page 12: `/editorial-design`
- **Screenshots**:
  - `/Users/sylvialeung/.gemini/antigravity/brain/9599710b-9701-4d3d-b58d-9321f98a7131/browser_sandbox/screenshots/step_77_shot_1.png`
  - `/Users/sylvialeung/.gemini/antigravity/brain/9599710b-9701-4d3d-b58d-9321f98a7131/browser_sandbox/screenshots/step_77_shot_2.png`
- **Structure & Verbatim Copy**:
  1. **Header Navigation** (shared)
  2. **Intro**:
     - `<h2>`: `Editorial Design`
     - Copy: `One of my key strengths in graphic design is editorial design including leaflets, handbooks and books. In these projects, I sharpened my ability to manage visual flow, balance image proportions, and ensure readability—core principles that are crucial for creating engaging and effective editorial content. These principles have naturally transitioned into my work in UI/UX design, where maintaining a clear visual hierarchy, optimizing layout, and enhancing user readability are essential. This foundation in editor design has benefited me with the skills to create intuitive and visually appealing interfaces.`
  3. **Project 1 — `Dietary of Body Factory`**:
     - `<h2>`: `Dietary of Body Factory`
     - `Project : Graduate Final project`
     - `Credits : Su wen hsiung, Cheng Yun Chieh, Cai Pei Yi, Hu Shu Ching, Xiao Jia Jie,  Su Yi Lun, Su wen hsiung`
     - `Description:`
       `Many people neglect their health. How can we better understand our bodies and choose the right foods?`
       `Inspired by Eastern philosophy, we explored the Wu Xing system, linking the five elements, organs, and colors. For example, Wood-type individuals should focus on liver health and eat green foods. This idea led to Dietary of Body Factory, a book that explains the body as a factory, using illustrations and interactive elements to help readers make healthier food choices.`
       `2017 Young Pin Design Award nomination`
  4. **Project 2 — `Miaoli Memorial Garden`**:
     - `<h2>`: `Miaoli Memorial Garden`
     - `Credits : Su wen hsiung`
     - `Description:`
       `Miaoli Memorial Garden is Taiwan’s only publicly managed, privately operated funeral park, integrating a funeral hall, crematorium, and columbarium cemetery into a comprehensive service. In this project, I help to create leaflet which  promote the Garden concept.`
  5. **Project 3 — `Taiwan Agricultural ingredients functional recipe`**:
     - `<h2>`: `Taiwan Agricultural ingredients functional recipe`
     - `Credits : Su wen hsiung`
     - `Description:`
       `This book combines insights from the Agricultural Experiment Station and nutritionists to introduce Taiwan’s functional foods and 50 creative recipes. Designed for all ages, it ensures both great taste and balanced nutrition.`
       `For this project, I was responsible for photography and the entire editorial design of the book.`
     - Link button (`target="_blank"`): `View Ebook` -> `https://issuu.com/tarilib/docs/tari-sp.196`
  6. **Footer** (shared `LET'S CONNECT`)
- **Media Image IDs (`alt=""` on all, full-bleed `1440px`)**:
  - Dietary of Body Factory: `zT8LPlJGJhpig3KAtm7uM8IXY.png`, `NECCSfy7bJvecF0PGM8peQwW1T8.png`
  - Miaoli Memorial Garden: `DFDibSic8xR0bjdx7JjiQWZ0to.png`, `QpzfNjXpPfXgJKbdvpGG4Nb1R8E.png`
  - Taiwan Agricultural recipe: `FyjT3MHp11W3GIojcseRM9zwc.png`
  - *(Note: Every page also contains an empty placeholder `<video src="">` with no active video media.)*

---

## 3. Design Tokens

- **Fonts & Sources**:
  - **`Libre Caslon Text`** (`400`, `700`, `italic 400`) — Google Fonts (`https://fonts.gstatic.com/s/librecaslontext/v5/...woff2`, `preconnect` to `fonts.gstatic.com`). Used for `h1` and `h2`.
  - **`Public Sans`** & **`Public Sans Variable`** (`400`, `500`, `700`, `italic 400/500/700`) — Framer Fontshare CDN (`https://framerusercontent.com/third-party-assets/fontshare/wf/...woff2`). Used for `h3`–`h6`, body `p`, nav links, and tags.
  - **`Inter`** (`400`, `600`, `700`, `italic 400`) — `https://framerusercontent.com/assets/...woff2` (Framer fallback/UI).
  - **`Geist`** (`600`) — `https://fonts.gstatic.com/s/geist/v5/...woff2`.
- **Type Scale** (Desktop `>=1200px` / Tablet `810–1199px` / Mobile `<=809px`):
  - `h1` (`Libre Caslon Text`, `400`/`700`, `-0.02em`): `48px` (`130%`) / `45px` (`80px`) / `36px` (`50px`)
  - `h2` (`Libre Caslon Text`, `400`/`700`, `-0.02em`): `32px` (`115%`) / `24px` (`135%`) / `19px` (`135%`)
  - `h3` (`Public Sans`, `400`/`700`, `-0.02em`): `28px` (`130%`) / `22px` (`130%`) / `18px` (`130%`)
  - `h5` (`Public Sans`, `400`/`700`, `-0.02em`): `20px` (`120.1%`) / `16px` (`120.1%`) / `14px` (`120.1%`)
  - `h6` (`Public Sans`, `400`/`700`, `0.01em`): `18px` (`120%`) / `13px` (`120%`) / `10px` (`120%`)
  - Body `p` primary (`Public Sans`, `400`/`700`, `140%`): `18px` / `16px` / `14px`
  - Body `p` secondary (`Public Sans`, `400`/`700`, `1.4em` / `140%`): `16px` / `13px` / `12px`
  - Tags / metadata (`Public Sans`, `500`, `-0.01em`, `120%`): `14px` / `13px` / `10px`
  - Caption (`Public Sans Variable`, `wght 500`, `#666666`): `12px` / `13px` / `10px`
- **Colors (Hex from Framer CSS tokens)**:
  - **Backgrounds / Surfaces**: `#f3f1ee` (page background), `#ebe9e6` (cards), `#f8f7f7`, `#ffffff`, `#f3f4f6`, `#f9fafb`
  - **Text**: `#1f2937` (headings & nav links), `#111827`, `#374151`, `#37474f`, `#4b5563` (body copy), `#6b7280`, `#7a8c93` (muted / link hover), `#9ca3af`, `#666666`
  - **Borders**: `#d1d5db`, `#e5e7eb`
  - **Accents**: `#ff4b53` / `#fc5555` (coral/red), `#ff8839` (orange), `#edc41a` (yellow), `#65b9ff` (sky blue), `#a38bff` (purple), `#29cc6a` (green), `#fcebef` (pink tint), `#f4edff` (lavender tint)
- **Layout & Breakpoints**:
  - **Max content width**: `1080px` centered (`180px` side margins at `1440px` width); select full-bleed `1440px` showcases on `/ai-slot`, `/branding`, `/editorial-design`, and `1400px` max-width on `/lemon-head` gallery.
  - **Breakpoints**: Desktop `>=1200px`, Tablet `810–1199.98px` (`810px` container), Mobile `<=809.98px` (`390px` container).

---

## 4. Interactions & Motion

- **Sticky Header**: `64px` top `<nav>` fixed at `y: 0` across scroll; collapses into a hamburger menu below `1200px`.
- **Interactive Hero Keyboard (`/`)**: 4 clickable illustration hotspots (Pencil → `/about-me`, Mouse → `/#selected-work`, Wand → `/ai-work`, Croissant → `/lemon-head`).
- **Interactive Venn Diagram (`/` Desktop)**: Hovering each circle (`User-Centered Thinking`, `Product Thinking`, `System thinking`) increases fill opacity and reveals a 3-bullet question callout beside the diagram. On `<1200px`, it switches to stacked cards with visible bullets.
- **Custom Cursor**: Hovering `My Selected Work` cards hides native cursor (`cursor: none!important`) and shows a custom arrow + `"View Project"` white pill cursor.
- **Scroll / Appear Animations**: Framer `IntersectionObserver` / `whileInView` fade/reveal animations; below-the-fold sections and images lazy-render on scroll.
- **Carousel (`/ai-mission`)**: Horizontal Framer carousel under `Filter , edit column and group by` with `Previous`/`Next` buttons, dot pagination (`Scroll to page 1`–`3`), `cursor: grab`/`grabbing` drag support, and custom arrow SVG (`6tTbkXggWgQCAJ4DO2QEdXXmgM.svg`).
- **Fanned Photo Stack (`/about-me`)**: 7 overlapping `300×400` cards (`Card 1`–`Card 7`) fanned horizontally.
- **Footer Keycaps**: Two-row keycaps (`LET'S` / `CONNECT`) with 3D colored bottom edges (`#ff4b53`, `#ff8839`, `#edc41a`, `#65b9ff`, `#a38bff`).

---

## 5. CMS Detection

- **No Framer CMS collection is used.**
- No dynamic collection URL patterns like `/projects/<slug>` or `/work/<slug>` exist. All **12 pages** in `sitemap.xml` are static top-level routes (`/`, `/ai-work`, `/about-me`, `/lemon-head`, `/ai-mission`, `/ai-slot`, `/game`, `/muji`, `/filter-usability`, `/graphic-design`, `/branding`, `/editorial-design`).
- The 5 UX case studies share a **manual structural template** (`Title` → `Hero` → `Role/Team/Timeline` → `Background` → `Result` → `Process` → `Reflection` → `Footer`), but each has custom sections/components (e.g., carousel on `/ai-mission`, Figma/Whimsical cards on `/muji`, and empty `href=""` footer social links on `/game`).

---

## 6. External Links & Integrations

- **Resume**: `https://drive.google.com/file/d/1P1q4h9hVQZ8YHX3aF9w6ayaXWMVhrgeQ/view?usp=sharing`
- **Social / Contact**: Instagram (`https://www.instagram.com/sylvialovedudu/`), Email (`mailto:sylvialeung1994@gmail.com`), LinkedIn (`https://www.linkedin.com/in/sylvia-leung`)
- **`/ai-work` Live Sites**: `https://sylvialovedudu.github.io/lemonhead100/`, `https://quota-purr-70572704.figma.site/`, `https://sylvialovedudu.github.io/photo-booth/`
- **`/muji` Prototypes**: Figma (`https://www.figma.com/proto/CE0tJiy1Tzq2L2yRQB1siO/Muji-redesign?node-id=0-1&p=f&viewport=42%2C259%2C0.06&t=nKMzMncRIZ7KbhBD-0&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A34&show-proto-sidebar=1`), Whimsical (`https://whimsical.com/muji-redesign-mock-up-flow-Mukpgr5FYGm5MmVn4TZ97C`)
- **`/editorial-design` Ebook**: Issuu (`https://issuu.com/tarilib/docs/tari-sp.196`)
- **Forms, Embeds & Analytics**: No forms, no Vimeo/YouTube/Figma/Calendly embeds, and no third-party analytics trackers observed; built with Framer (`Framer be2c554`) using Framer's built-in `framer-search-index` JSONs.
</SYSTEM_MESSAGE>
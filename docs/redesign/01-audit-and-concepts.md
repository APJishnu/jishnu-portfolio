# Portfolio redesign — Phase 1 audit + Phase 2 concepts

Audited 2026-12-05 against a production build (`next build && next start`), Lighthouse 12 (mobile emulation, headless Chrome), DOM measurement in a 1024px and 375px viewport, and a full read of `src/`.

---

## Baseline numbers (before)

| Page | Perf | A11y | Best Pr. | SEO | LCP | CLS | TBT | FCP |
|---|---|---|---|---|---|---|---|---|
| `/` | 88 | 95 | 93 | 100 | 3.0 s | **0.134** | 10 ms | 1.8 s |
| `/work/revalo` | 94 | 95 | 96 | 100 | 2.9 s | 0.004 | 10 ms | 2.0 s |

- First-load JS: 158 kB on `/` (103 kB shared + Framer Motion + client components). TBT is low, so JS isn't the bottleneck yet.
- CSS: one 125 kB render-blocking stylesheet. Lighthouse estimates 1.0–1.35 s savings from render-blocking resources.
- Fonts: `@fontsource` imports for 3 families / 7 weights emit **76 woff2 files** (580 kB on disk, all unicode subsets) and their `@font-face` rules all ship in the blocking CSS.
- LCP element on `/` is the hero `<h1>`, which is the text that gets animated in.
- Note: SEO scores 100 only because Lighthouse doesn't check canonical, OG image, JSON-LD, robots or sitemap. All of those are missing (see below).

---

## Phase 1 — Prioritized audit

### Critical

| # | Issue | Evidence | Impact | Fix | Effort |
|---|---|---|---|---|---|
| C1 | **No project imagery at all** | 0 `<img>` on `/`. Projects are drawn as CSS "editorial studies" (`project-artwork.tsx`) | Recruiters can't see the work. This is the biggest credibility gap | Real screenshots in a browser frame via `next/image` (AVIF/WebP, `sizes`, blur placeholder). `[ADD … SCREENSHOT]` placeholders until you supply them | M (needs your assets) |
| C2 | **AI/meta copy shown to visitors** | `project-artwork.tsx:117` caption "Editorial study · composed from documented project details" plus aria-label "…It is not a screenshot." `work/[slug]/page.tsx:125` "SOURCE SCOPE" + `unknowns` on every case study. Engineering notes like "The resume does not attribute ownership of the whole platform to Jishnu…", "The project stack listed in the resume includes…", "Its dates are not recorded in the supplied resume". CineMagic period reads "Portfolio project · dates not specified" | Reads as generated. It talks about a "supplied resume" instead of in your own voice | Delete `unknowns`. Rewrite all project copy in first person. Turn the attribution caveats into plain statements ("Team project at Techfriar. I built X and Y.") | S |
| C3 | **Homepage `<title>` is "Index of work"** | Rendered HTML: `<title>Index of work</title>`. Page-level `metadata.title` in the root segment skips the layout's `template` | Your name isn't in the search result or tab title | Home uses the absolute title "Jishnu A P — Full-Stack Developer" | S |
| C4 | **Your name isn't the hero** | H1 = "I build digital experiences that make ideas work." Your name appears only at 10.9px in a mono strip | A visitor can't tell whose site this is in 5 seconds | H1 = **Jishnu A P**, then role, then one specific line | S |
| C5 | **H1 invisible until its animation finishes** | `TextReveal` starts every word at `y: 110%` inside an overflow mask. My screenshot at load caught the H1 cut off mid-line. LCP 3.0 s, and the LCP element is this H1 | Blank hero on slow devices. LCP fails the < 2.0 s target | Server-render the final state. Animate only an accent (underline, cursor, JSON key) and never gate text visibility | S |

### High

| # | Issue | Evidence | Impact | Fix | Effort |
|---|---|---|---|---|---|
| H1 | **Tiny text** | Lighthouse `font-size`: only **59.85% legible text** on mobile. 32 visible text nodes under 11px at 1024px. Smallest: `.artwork-disclosure` 6.4px, `.study-revalo-band` 6.9px, `.study-future-scope` 9.0px, career years 8.3px, project context labels 8.3px, footer 9.6px. Body-ish copy like `.capability-row p` is 11.7px | Unreadable on phones. Fails the 12px label / 16px body rule | Token type scale: 12 / 14 / 16 / 20 / 28 / 40 / 64 / clamp display. Delete the about 30 one-off `font-size` values in `globals.css` | M |
| H2 | **Contrast failures** | Accent `#f04b27` on paper `#f3f1eb` = **3.24:1**. `--muted #85847d` on paper = 3.32:1. axe flags `.opportunity-band .mono-label`. White on orange buttons = 3.66:1 | Fails WCAG AA for text | Accent text in a darker clay (≥ 4.5:1). Keep the bright orange for non-text fills only. Retire `--muted` for text | S |
| H3 | **Tap targets under 44px** | 20 targets on `/` below 44px: brand link 22px tall, Resume 36px, Field notes / Case study / Live site 40px, nav links 30–35px wide. Footer links are 9.6px text with no padding (about 13px tall) | Mis-taps on mobile. Fails WCAG 2.5.8 and the brief's 44px rule | `min-block-size: 44px` and padding on every interactive element. Footer links become padded blocks | S |
| H4 | **Layout shift 0.134 on home** | Lighthouse `layout-shifts`: `.project-preview-panel` moves after hydration | Fails CLS < 0.05 | Reserve the panel's box with `aspect-ratio`. Don't swap client-only content into the initial layout | S |
| H5 | **Render-blocking fonts/CSS** | 125 kB CSS. 76 font files declared. 3 families | +1.0–1.35 s to FCP/LCP | `next/font` (self-hosted, latin subset, `display: swap`, preload). Max 2 families. Shrink CSS by deleting unused rules (16 kB flagged unused) | S |
| H6 | **Theme flash** | `site-header.tsx` reads `localStorage` in `useEffect`, so dark-theme users get a light frame first. `prefers-color-scheme` isn't used as the default | Visible flash and a jarring first impression | Inline blocking script in `<head>` sets `data-theme` before paint. Default to the system setting | S |
| H7 | **Sharing / SEO plumbing missing** | No `og:image` (but `twitter:card=summary_large_image`), no canonical, no `metadataBase`, `/robots.txt` 404, `/sitemap.xml` 404, no Person JSON-LD, `/favicon.ico` 404 (console error, which costs Best Practices points) | Blank link previews on LinkedIn, WhatsApp and Slack, which is how recruiters share you | `metadataBase`, `alternates.canonical` per page, `opengraph-image.tsx` (next/og, 1200×630), `robots.ts`, `sitemap.ts`, `icon.tsx`, Person JSON-LD in the layout | S |
| H8 | **Contact is mailto only** | Footer and `/contact` only have `mailto:` | Breaks for anyone on webmail without a mail handler, which is most recruiters on desktop | Copy-to-clipboard button with toast, plus LinkedIn, GitHub and Resume. Add a form only if you want a backend (see Q2 below) | S |
| H9 | **Decorative label noise** | Top strip "JISHNU A P · INDEX OF WORK · 2024—PRESENT / FILE 01/04 · INTERACTIVE ARCHIVE / OTTAPALAM · KERALA". Canvas "FILE 01 / 04 · FIELD STUDY". "PROJECT INDEX · 04 FILES", "R—01", "LAYER 01", "PROJECT FILE 01 / 04", "PREVIOUS FILE · 03" | Competes with the content. The archive metaphor costs clarity | Keep at most one label per section, and only when it adds information (company, year, stack) | S |

### Medium

| # | Issue | Evidence | Impact | Fix | Effort |
|---|---|---|---|---|---|
| M1 | Vague copy | "I build digital experiences that make ideas work", "Work made with teams.", "Good work starts with a conversation.", "Part of a wider body of development work." | Sounds like a template and says nothing specific | One concrete sentence, e.g. "I build Next.js front ends and the Node APIs behind them — most recently Revalo, a car-valuation product I run solo." | S |
| M2 | Project row behaves differently by viewport | `project-browser.tsx` renders both a `<Link>` (desktop) and a `<button>` (mobile) per row. On mobile, tapping previews; on desktop, clicking navigates | Double DOM. Mobile users need two taps to reach a case study, and the mental model is inconsistent | One element per row with the same behavior everywhere. Preview opens on hover/focus, plus an explicit "Open" | S |
| M3 | axe: `aria-allowed-role`, `label-content-name-mismatch` | `<figure role="img">`. Brand link aria-label "Jishnu A P, home" vs visible "J/AP Jishnu A P". Mobile project buttons' aria-label doesn't start with the visible text. `.about-index-link` | Screen readers and voice control can't match the labels | Drop the redundant aria-labels and let visible text name the control | S |
| M4 | Motion that doesn't serve content | Whole-page fade on every route. Clip-path wipe on project canvas (clip-path is a paint, not transform/opacity). Decorative scroll-progress bar. "Back to the index" link | Delay and jank on mid-range Android | Keep reveal-on-scroll (opacity + 16px). Replace the clip-path wipe with transform/opacity crossfade. Drop the scroll bar | S |
| M5 | No type or spacing system | `globals.css` is 922 lines with about 30 distinct font sizes (0.40–1.0rem) and gaps like 13 / 15 / 17 / 19px | Rhythm feels slightly off everywhere and is hard to maintain | Tailwind theme tokens on an 8px scale. Move to utility classes plus a few component classes | M |
| M6 | Content leaks into components | Full tech list hard-coded in `app/page.tsx:71`. Career line hard-coded in `project-browser.tsx`. "FOUR SELECTED PROJECTS", contact copy, footer copy inline. Skills duplicated in `skillGroups` and `featuredSkillLines` | Editing content means editing JSX | Move everything into `/content/*.ts` (profile, projects, experience, skills, links, site copy) with one skills source and tags linking skill → projects | S |
| M7 | Availability status not confirmed | `PRODUCT.md` says don't show work status without confirmation. Phase 3 asks for an availability badge | Could publish a claim you didn't mean to make | Your call (see Q1). Ship as a data flag, default off | S |
| M8 | Framer Motion on every page for small effects | Used for page transition, reveals, text reveal, canvas | About 40 kB parsed on every route | Plain CSS + IntersectionObserver for reveals. Lazy-load Motion only for the signature interaction | M |

### Low

| # | Issue | Evidence | Fix | Effort |
|---|---|---|---|---|
| L1 | Dead code and assets | `legacy/` (about 70 shadcn components, SCSS sections), `hooks/use-toast.ts`, `lib/utils.ts`, `themes/styles/progress.module.scss`, `public/personal/*` (**7.0 MB**, unreferenced), 2 of 3 resume PDFs unreferenced | Delete, after you confirm nothing external links to the old PDFs | S |
| L2 | Lint disabled | `eslint.ignoreDuringBuilds: true`, no `lint` script | Add `next lint` / eslint flat config to CI | S |
| L3 | Legacy JS polyfills | Lighthouse: 11–12 kB legacy JS. `target: ES2017` | Modern browserslist | S |
| L4 | Portrait | `public/images/jishnu-portrait.webp` exists and uses `next/image` (good). Only on `/about` | Reuse in About on the home page if wanted | S |

### Things that are already good (keep)
- Strict TypeScript, App Router, static generation of every route, low TBT.
- Skip link, `:focus-visible` rings, `prefers-reduced-motion` handling in CSS and Motion, one H1 per page.
- Content mostly in `src/data/*.ts`, and company vs independent vs personal work is already modeled.
- Honest attribution (company work labeled as contribution). Keep the honesty and lose the meta tone.

---

## Phase 2 — Three concepts

All three keep the same rules: name-first hero visible on first paint, 2 font families max, 1 background / 1 text / 1 accent plus neutrals, an 8px grid, and a ⌘K palette in the nav (required by Phase 3 either way, so it's a supporting feature in A and C, not the signature).

Contrast ratios below are WCAG ratios against that palette's background, computed from the hex values.

### A. "Request → Response" — *the portfolio is its own API* (recommended)

**Idea:** Every piece of content on the site is served by a real, public endpoint (`/api/jishnu`, `/api/projects/revalo`, …) built from the same `/content/*.ts` files. The page is the rendered response, and any section can be flipped to show the raw response that produced it.

| | Light | Dark |
|---|---|---|
| Background | `#F4F2EC` warm paper | `#111113` |
| Text | `#16161A` — 16.1:1 | `#EDEBE5` — 15.8:1 |
| Accent (clay) | `#C2410C` — 4.6:1 | `#FB8A4C` — 7.9:1 |
| Muted neutral | `#5F5E5A` — 5.8:1 | `#A3A19B` — 7.3:1 |

Keeps your current paper + clay identity, fixed for AA.

**Type:** Geist Sans (UI, body, display at heavy weight and tight tracking for the name) + Geist Mono (requests, JSON, labels). Both are variable fonts on Google Fonts and load through `next/font`.

**Signature interaction — the "View response" toggle:** Each section header is a request line, like `GET /api/projects/revalo  200 · 2.1 kB`. Click or tap it (or press `J` with a section focused) and the rendered section crossfades into the actual JSON it came from, syntax-highlighted, with keys linked to the matching parts of the layout: hover `"stack"` and the stack chips light up. The hero loads already rendered. On first visit only, a single request line types out above your name and the status badge flips to `200 OK`. That's the one typewriter on the site, and it never hides the name. Because the endpoints are real, a technical reviewer can `curl jishnuap.in/api/jishnu` and get your profile. That's the whole pitch in one gesture: *I build the interface and the API behind it.*

**Supporting micro-interactions:**
1. Status pill in the nav (`200 · available` / `200 · not looking`) driven by one data flag.
2. Project cards show response-time-style metadata (`Next.js → Fastify → MongoDB`) as a tiny animated request path on hover/focus, with a static path on touch.
3. Copy-email button returns a toast styled as a response: `201 Created — copied apjishnu23@gmail.com`.
4. Stack section: hover or tap a skill to highlight the projects whose JSON includes it.
5. ⌘K palette doubles as an endpoint list (`/projects/revalo`, `/resume`, `/theme`).

**Why it fits a full-stack dev:** It shows the interface and the API at once, the data is single-sourced, and the site's own architecture becomes a working case study. Unlike a fake terminal, the data is real and useful.

**Risk:** It could tip into "developer cosplay" if overdone. The fix is that the JSON view is opt-in per section and the default view is a calm, editorial layout.

---

### B. "Command Palette" — *navigate the portfolio like a dev tool*

**Idea:** A minimal dark interface where the hero *is* an open palette input. Everything — projects, resume, email, theme, case studies — is one keystroke or tap away.

| | Dark (default) | Light |
|---|---|---|
| Background | `#0B0C0E` | `#F6F6F3` |
| Text | `#E8E8E3` — 15.9:1 | `#121314` — 17.2:1 |
| Accent (electric lime) | `#C6F432` — 15.3:1 | `#3F6212` — 6.5:1 |
| Muted neutral | `#8B8D91` — 5.9:1 | `#5E6064` — 5.8:1 |

**Type:** Bricolage Grotesque (name and headings, variable width axis) + IBM Plex Mono (everything else).

**Signature interaction — the live palette hero:** Under your name sits a focused input that shows rotating suggestions ("open revalo", "copy email", "show backend work"). Typing fuzzy-filters real actions and content. Results preview inline: a project result shows its screenshot and stack in the right pane before you press Enter. On mobile it's a full-width tap target that opens a bottom sheet. The page below still scrolls normally for people who don't type.

**Supporting micro-interactions:** keyboard hints that only appear for keyboard users, result rows with magnetic hover, recent-commands memory (local only), `?` overlay listing shortcuts, theme switch as a palette command with a view-transition crossfade.

**Why it fits:** It signals tool-builder fluency and rewards exploration.

**Risk:** ⌘K palettes are now common on dev portfolios, so this concept is the least unique of the three. Recruiters who don't type get less out of the signature.

---

### C. "Layer Map" — *every project, drawn as the stack it runs on*

**Idea:** A sticky, thin-line three-layer diagram (Interface / API / Data) stays beside the content. As you scroll through a project, its layers draw themselves in, label what you owned on each layer, and resolve into the real screenshot.

| | Light (default) | Dark |
|---|---|---|
| Background | `#EEF1F4` blueprint paper | `#0C1420` |
| Text | `#0F1B2D` — 15.3:1 | `#E3E9F1` — 15.1:1 |
| Accent (drafting blue) | `#1D4ED8` — 5.9:1 | `#7AA2FF` — 7.4:1 |
| Muted neutral | `#56627A` — 5.4:1 | `#93A0B4` — 7.0:1 |

**Type:** Newsreader (name and headings, editorial) + JetBrains Mono (labels, diagram annotations).

**Signature interaction — the layer map:** One SVG with three horizontal planes. Scroll position (or tap on mobile) drives `stroke-dashoffset` to draw each project's nodes, such as `Next.js → Fastify → MongoDB` for Revalo or `MUI admin → NestJS API` for Okinawa Navi, with your owned layers filled in clay and team-owned layers outlined only. That makes "what I did vs. what the team did" visible at a glance. Hover a skill in the Stack section and every project node using it lights up across the map.

**Supporting micro-interactions:** wireframe-to-screenshot crossfade per project, layer filter chips ("show only API work"), draw-on underline for active nav, and case-study architecture diagrams that reuse the same component.

**Why it fits:** It's the most honest way to show full-stack *ownership*, and it works without screenshots, so you can launch it before you collect assets.

**Risk:** It's the heaviest build (SVG choreography), and scroll-driven drawing needs care to stay at 60fps on mid-range Android. GSAP/ScrollTrigger may be justified here.

---

### Recommendation

**Go with A, and borrow C's ownership coloring for the case-study architecture diagrams.** A is the only concept whose signature is *literally true* (the API exists), it keeps the brand equity of your current paper and clay palette, and it degrades gracefully: with JS off or reduced motion, it's a clean, fast, static page.

If screenshots will take weeks to collect, C is the safer launch because it looks complete without them.

---

## Decisions I need from you before Phase 3

1. **Concept:** A, B, or C (or a mix)?
2. **Availability badge:** show "open to opportunities"? `PRODUCT.md` currently says not to publish work status without your confirmation.
3. **Contact form:** add one? It needs a sender, such as a Resend API key or a Formspree endpoint. Otherwise I'll ship copy-email + LinkedIn + GitHub + Resume only.
4. **Cleanup:** OK to delete `legacy/`, unused `public/personal/*` (7 MB) and the two unreferenced resume PDFs?
5. **Screenshots:** can you supply Revalo screenshots (desktop + mobile, ideally the 7-step flow and history screens)? Company projects (VoteFriar, Okinawa Navi) may be under NDA. Tell me if screenshots are allowed or if those cards should stay diagram-only.

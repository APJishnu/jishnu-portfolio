# Redesign — build notes (Concept A: Request → Response)

Branch: `redesign/request-response`

## The idea

The site is its own API. Every section is rendered from a real JSON endpoint built from `src/content/*.ts`:

| Endpoint | Section |
|---|---|
| `/api` | Index of all endpoints |
| `/api/jishnu` | Hero |
| `/api/projects`, `/api/projects/[slug]` | Work and case studies |
| `/api/experience` | Experience |
| `/api/stack` | Stack (includes which projects use each skill) |
| `/api/about`, `/api/contact` | About, Contact |

The signature interactions:

1. **Linked hero.** The rendered profile sits next to its JSON response. Hover a JSON line, or tap it on touch screens, and the matching part of the page lights up, and the reverse.
2. **Live request lines.** When a section scrolls into view, it makes one real request to its endpoint and shows the measured status, time and size (e.g. `200 · 14 ms · 1.8 kB`).
3. **View response.** Every section can flip to the live JSON body of that same request. `curl https://jishnuap.in/api/jishnu` returns exactly what you see.

## How to edit content

Everything lives in `src/content/`:

- `profile.ts`: name, pitch, links, about text, education, and the **availability flag** (`availability.show`, currently `false`)
- `projects.ts`: projects, screenshots, flow steps, decisions, architecture layers with ownership (`mine` / `shared` / `team`)
- `experience.ts`: roles
- `skills.ts`: skill groups. Project `stack` arrays must use these exact names; TypeScript enforces it.

Anything in `[SQUARE BRACKETS]` renders as a visible dashed placeholder until you replace it.

## Placeholders to fill

| Where | Placeholder |
|---|---|
| `profile.ts` → `about[2]` | `[ADD A PERSONAL LINE — what you care about in your work, or what you do outside it.]` |
| `profile.ts` → `availability` | Set `show: true` if you want the "Open to full-stack roles" badge (hero) |
| `projects.ts` → Revalo `outcome` | `[ADD METRIC — e.g. valuations run or accounts created]` |
| `projects.ts` → Revalo `decisions[3]` | `[ADD A CHALLENGE]` — a hard bug or trade-off |
| `projects.ts` → VoteFriar | `[ADD A CHALLENGE]`, `[ADD METRIC OR OUTCOME]` |
| `projects.ts` → Okinawa Navi | `[ADD A CHALLENGE]`, `[ADD OUTCOME]` |
| `projects.ts` → CineMagic | `[ADD YEAR]`, `[ADD A CHALLENGE]` |

Visuals:
- **Revalo:** 4 real screenshots captured from revalo.jishnuap.in (report, flow, method, phone) in `public/work/revalo/`. Replace them whenever the product changes.
- **VoteFriar, Okinawa Navi:** company projects, so no screenshots. Each has a custom animated illustration (`src/components/visuals/illustrations.tsx`) that shows how the product works, with generic data and a visible "Illustration" tag. No real client data, names or numbers.
- **CineMagic:** also an illustration for now (the live listing shows "No movies available" and uses studio poster art). To swap in a real screenshot: put it in `public/work/cinemagic/`, add an entry to `screenshots` with `src`, `width`, `height`, and the screenshot wins over the illustration automatically (`ProjectVisual`).

## Before / after (Lighthouse 12, mobile, simulated throttling, local production build)

| Page | Perf | A11y | Best Pr. | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` before | 88 | 95 | 93 | 100 | 3.0 s | 0.134 | 10 ms |
| `/` after | **97** | **100** | **100** | 100 | 2.6 s | **0** | 0 ms |
| `/work/revalo` before | 94 | 95 | 96 | 100 | 2.9 s | 0.004 | 10 ms |
| `/work/revalo` after | **97** | **100** | **100** | 100 | 2.5 s | **0** | 0 ms |

- Using devtools (real) throttling instead of the simulation, `/` scores **Perf 100, LCP 1.5 s**. Unthrottled, the observed LCP is about 0.1 s.
- The simulated LCP (2.5 s) is still above the 2.0 s target. Lighthouse's simulation adds about 450 ms of TTFB on localhost, and LCP is the hero paragraph, which has no image to load. Expect lower numbers on the Vercel CDN. Re-measure after deploying.
- First-load JS on `/`: 158 kB → **117 kB**. `framer-motion` and the three `@fontsource` packages were removed. 76 font files → 2 (Geist and Geist Mono via `next/font`).

## Rework (v2): "Graphite & Amber"

Why it changed: recruiters spend seconds on a portfolio, so the page now answers four questions in order: who (name + role, first paint), how experienced (snapshot strip), what I built (one stacked card per project), where I worked (timeline with dates and durations).

- **Palette:** replaced in v3 by "Ink & Cobalt", see below.
- **Grid:** one 12-column container. Section heads sit in a sticky 4-column rail on desktop with content in 8 columns; Work uses a full-width head and 7/5 cards.
- **Hero:** avatar + mono eyebrow, name with amber caret, "Full-stack at JIIXEL ARC · previously Techfriar", pitch, CTAs, and the live JSON card. A 4-item snapshot strip follows (years, companies, live product, current role), all computed from content files.
- **Work:** cards stack on scroll (sticky, offset per card, equal min-height so none peeks out). Each card: visual, kind, period, problem, "My part", request path, CTAs.
- **Illustrations (CSS only, container-query sized, play once on reveal):** VoteFriar poll bars + SSE event log + vote counter; Okinawa admin table + edit drawer + upload + "Saved ✓"; CineMagic seat map + picked seats + "Booked ✓".
- **Experience:** timeline with date range and computed duration per role, "Current" tag, owned summary, highlights, stack chips, project link. Total duration in the section lead.
- **Motion:** transform/opacity only; `animation-timeline: view()` for the timeline rail where supported; everything instant under reduced motion.
- **OG image, favicon, theme-color** updated to the new palette.

Lighthouse (mobile, local production build, after rework):

| Page | Perf | A11y | Best Pr. | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` | 100 | 100 | 100 | 100 | 0.9 s | 0 | 0 ms |
| `/work/okinawa-navi` | 100 | 100 | 100 | 100 | 0.9 s | 0 | 0 ms |
| `/work/votefriar` | 100 | 100 | 100 | 100 | 0.9 s | 0 | 0 ms |

Checked live in Chrome at 1440×900 (dark + light) and in a 375×812 mobile viewport (no horizontal overflow, illustrations not clipped).

## v3: responsive + "Ink & Cobalt"

**Palette (simpler, calmer).** Neutrals carry the page; primary buttons are solid ink; one cobalt accent is kept for signals only (active tab, live status, caret, "My part", counts, links).

| | bg | text | muted | accent |
|---|---|---|---|---|
| Light | `#F7F7F5` | `#101114` (17.6:1) | `#5A5F69` (6.0:1) | `#2B55E0` (5.6:1, white on it 6.0:1) |
| Dark | `#0B0C0F` | `#ECEDEF` (16.7:1) | `#9AA0AA` (7.4:1) | `#86A1FF` (8.0:1) |

**Phone and tablet (< 1024px).**
- App chrome: a floating bottom tab bar (Work, Experience, Stack, About, Contact) with a sliding active pill. It hides while you scroll down and returns on scroll up. It respects the safe-area inset. The top bar keeps brand, search and theme.
- Scroll progress hairline under the nav (all sizes, scroll-driven).
- Stacking cards on every size: the same sticky deck as desktop, when the screen is tall enough (≥ 760px) to hold a whole card. As the next card slides over, the one underneath scales back and dims (scroll-driven, all sizes). Cards share one height, so none peeks out. On phones the card is compact: the problem statement and request path move to the case study, and the screenshot tabs become swipe + dots.
- Illustrations scale as a whole, like a screenshot thumbnail, instead of reflowing.
- Hero: stat cards come before the API card; the JSON is a faded preview with "Show full response".
- Stack: tapping a skill opens a bottom sheet with its projects. It closes when the section scrolls away.
- Tablet uses its width: two-column section heads, two-column card info, a dated timeline column, two-column chip groups, About side by side.
- Motion on touch: section rule draws in, timeline cards slide in and their dots pop, chips pop in sequence, the About photo settles, the gallery slides from the swipe direction. Press feedback (scale) on buttons and tabs, and a light haptic on Android when copying the email or pinning a skill. All of it is off under reduced motion.

Lighthouse (mobile, clean production build): `/`, `/work/revalo`, `/work/votefriar`, `/work/okinawa-navi`, `/work/cinemagic`: **100 / 100 / 100 / 100**, CLS 0, LCP 0.9–1.8 s.

Note: `next dev` and `next build` share `.next/`. Running both at once corrupts the build: static files return 400 and the page renders unstyled. Stop the dev server, or build from a copy, before measuring.

## v4: "Backwater", minimal surfaces, reference layout

- **Palette "Backwater"** (a Kerala dusk): paper `#F6F5F0`, ink `#0E1615`, lagoon teal accent `#0A6A66`,
  plus palm jade `#2D7F5E` and saffron `#B4601A` used only inside one gradient (`--grad`).
  Dark: `#0A0E0E` / `#EAEEEA` / `#4FD1BE`, jade `#93D58F`, saffron `#F2B35B`.
  Contrast: light fg 16.8, muted 6.2, accent 5.9 (white on accent 6.4); dark fg 16.6, muted 7.6, accent 10.3.
  Jade and saffron are below 4.5 on paper, so they only appear in large text (the role word) and decoration.
- **Minimal surfaces**: hairline borders on cards, chips, toggles, tabs, footer and section dividers are gone.
  Cards use soft elevation (`--shadow-sm/md/lg`), chips and toggles use a tinted fill (`--sunken`).
- **Nav**: gradient "J" monogram and name, centred links in a soft pill, GitHub/LinkedIn (≥1200px),
  search, theme, and a "Let’s talk" button (≥1024px). The Resume button moved to the hero ("Download CV").
- **Hero** (following the reference layout): status pill (current company + city; the availability label shows only
  if `profile.availability.show` is turned on), name, role with the gradient word, pitch, two actions, three facts
  computed from content (years, companies, live products). On the right: a slanted photo card on a gradient plate
  that tilts toward the pointer, a "Revalo is live" chip and the floating `/api/jishnu` response card.
- **Highlights** (new, under the hero): Tech stack card with logo tiles (simple-icons, CC0; monochrome, brand colour
  on hover) and a Focus areas card (`profile.focus`).
- **About** no longer repeats the photo: copy + a facts card (based in, currently, previously, education).
- Not used from the reference on purpose: "6+ projects delivered" (not true: 4 projects are shown) and
  "Available for new opportunities" (needs your confirmation, see `profile.availability`).
- Favicon / apple icon: gradient squircle with "J". OG cards and `themeColor` use the new palette.
- Lighthouse (mobile, local production build): home 100/100/100/100, LCP 1.2 s, CLS 0;
  /work/revalo 100/100/100/100, LCP 1.9 s, CLS 0.

## v5: motion, floating nav, experience journey

- **Nav**: a floating glass capsule 12px off the top, with a conic "sheen" that travels round its edge.
  A pill glides to the hovered link, or back to the section you're in, with a glowing gradient filament.
  Under the name, a live readout shows the endpoint for the current section (`GET /api/experience`).
- **Hero portrait**: the photo is now an arch-framed portrait, upright and never covered.
  - Behind it, an orbit ring carries five stack logos.
  - Two chips sit on it: "Revalo is live" and the live local time in Kerala (IST).
  - On desktop the API card sits beside the face. On touch sizes it sits under the portrait and only tucks over its bottom edge.
- **Parallax**:
  - Pointer depth: each hero layer moves by its own `--d`. Fine pointers only.
  - Scroll-driven (`animation-timeline`):
    - The hero copy lifts and fades.
    - The portrait sinks and the orbit turns. The API card rises, desktop only.
    - The outlined stack band slides sideways.
    - The highlight cards rise in.
    - The experience rail fills as you scroll.
  - Everything is at rest at scroll 0, and nothing moves with reduced motion.
- **Request-log band** between the intro and Work: big outlined stack words that drift with the scroll, over a ticker
  of the page's real requests (status, path, count, size). It is decorative and hidden from screen readers.
- **Experience** is a journey:
  - A career bar: each company is a segment sized by its months, and the segments grow in.
  - Per company: a sticky meta column with a big index that fills with the gradient, a rail that fills while you scroll, and a card that unfolds.
  - The card's highlights stagger in, and a "Worked on →" link goes to the case study.
- **Section titles**: words rise out of a mask when the section arrives.
- **Spotlight**: highlight and experience cards get a soft light that follows the pointer.
- Lighthouse (mobile, local production build): home 100/100/100/100, LCP 1.4 s, CLS 0;
  /work/revalo 100/100/100/100, LCP 1.9 s, CLS 0.

## v6: "Graphite & Signal"

Dark is the default. A single accent, lime `#C6F24E`, is used for five things only: the primary CTA, the live dot, the active nav state, focus rings and the one hero word. In light, any text in the accent colour uses `#4D7C0F` instead, because lime on near-white is unreadable. Borders are 1px lines and there are no shadows. Radius is 12. The type scale is 14/16/18/24/32/48/72/96.

| Theme | Foreground | Background | Ratio |
| --- | --- | --- | --- |
| Dark | text #F2F2EE | bg #0E0F11 | 17.09:1 |
| Dark | text #F2F2EE | surface #16181B | 15.85:1 |
| Dark | muted #A3A7AE | bg #0E0F11 | 7.94:1 |
| Dark | muted #A3A7AE | surface #16181B | 7.37:1 |
| Dark | accent / focus #C6F24E | bg #0E0F11 | 14.80:1 |
| Both | accent-ink #0E0F11 | accent #C6F24E | 14.80:1 |
| Light | text #121314 | bg #F7F7F4 | 17.33:1 |
| Light | text #121314 | surface #FFFFFF | 18.60:1 |
| Light | muted #5A5F66 | bg #F7F7F4 | 6.00:1 |
| Light | muted #5A5F66 | surface #FFFFFF | 6.43:1 |
| Light | accent-text / focus #4D7C0F | bg #F7F7F4 | 4.65:1 |
| Light | accent-text #4D7C0F | surface #FFFFFF | 4.99:1 |
| Light | accent fill #C6F24E | bg #F7F7F4 | 1.21:1 (fill only, always behind dark ink; the live dot is decorative) |

**Bugs fixed**
- **"Selectedwork":** the word splitter keeps the spaces, and the heading keeps an `aria-label`.
- **Horizontal overflow:** none at 360, 390, 768, 1280 or 1440. The causes were the hero orbit, glow and bleed, the marquee, the contact link row and the API-card rows.
- **Career bars:** computed from real dates and clamped inside the track.
- **Durations:** one utility, `src/lib/dates.ts`, rounding down. JIIXEL ARC shows 11 mos, Techfriar 1 yr 5 mos, total 2 yrs 4 mos.
- **Invisible content:** content is visible on first paint and with no JS. Only blocks that start below the fold wait to reveal.
- **Stacked cards fading to grey:** the sticky deck is gone and Work uses alternating rows.

**Motion.** CSS plus one IntersectionObserver. Framer Motion was not added because the budget doesn't need it.
- **Load sequence** (about 900ms): nav 0, pill 80, H1 160, sentence 240, CTAs 320, card 400+.
- **Scroll reveals:** 60ms stagger, 20px rise, once, at 15% in view.
- **Hover:** 1px lift, screenshots scale to 1.02, underlines animate in.
- **Case study:** a shared-element view transition carries the screenshot from the card.
- **Theme switch:** a 200ms colour cross-fade.
- **Reduced motion:** everything is instant.

**Removed components:** `TabBar` (the mobile bottom bar), `LocalTime` (the hero clock), `RequestLog` (the request-log band), `Highlights` (the stack marquee and focus strip), `HeroExpand`. The following were also removed:
- the arch-frame hero with its stack orbit, glow blobs and pills
- the nav route readout and travelling sheen
- per-section request lines and status fetches; JSON is kept only in the hero card and in Work's "View as JSON"
- the footer API line
- the magnetic, tilt and spotlight effects
- the parallax layers and scroll-timeline effects
- the sticky card deck
- gradient text

**Lighthouse (mobile, local production build):** home 100/100/100/100, LCP 0.9 s (v5: 1.4 s), CLS 0, TBT 10 ms; /work/revalo 100/100/100/100, LCP 1.1 s (v5: 1.9 s), CLS 0. The intro first held the LCP sentence back (2.7 s), because it faded from opacity 0. Hero text now starts at 0.2 opacity, so it paints on the first frame.

**Placeholder:** the "[ADD A PERSONAL LINE …]" in `src/content/profile.ts` (About). The photo is already in place.

## Changelog

- **New concept:** "Request → Response". Name-first hero with a linked live JSON panel. Each section is a real endpoint with measured status and a "View response" toggle.
- **Real screenshots** of Revalo in a browser frame with tabbed gallery. Visible placeholders mark the other projects.
- **Featured Revalo section:** problem, role, stack request-path, 7-step flow that animates in sequence, Live site and Case study CTAs.
- **Project cards:** company/personal labels, a stack overlay on hover (always visible on touch), and an animated request path.
- **Experience:** timeline with a scroll-linked rail and an expandable "what I owned" for each role.
- **Stack explorer:** hover, focus or tap a skill to highlight the projects that use it, with a count badge and a live status line.
- **Contact:** copy-email button with toast (`201 Copied …`) and a fallback, plus Email, LinkedIn, GitHub and Resume.
- **⌘K / Ctrl+K command palette:** native `<dialog>`, full combobox keyboard model, fuzzy search. It doubles as the mobile menu.
- **Themes:** light/dark follow the system by default, with no flash (inline boot script). The toggle spreads the new theme as a circle via the View Transitions API.
- **Page transitions** run on client navigation only, never on first paint.
- **Case studies:** hero, screenshot, problem, role, architecture diagram coloured by ownership, flow, features, challenges and decisions, outcome, prev/next.
- **SEO:** home title "Jishnu A P — Full-Stack Developer", per-page titles and descriptions, canonical URLs, `metadataBase`, 1200×630 OG images via `next/og` (site + one per project), Person JSON-LD, `robots.txt`, `sitemap.xml`, generated favicon and apple icon.
- **Accessibility:** one H1 per page, landmarks, skip link, visible focus rings, every target ≥ 44px, no text under 12px, all text ≥ 4.5:1 contrast. `prefers-reduced-motion` makes every animation instant and shows all content.
- **Motion budget:** reveals, typing, wipes, packets, rails and the theme reveal all use transform/opacity. One typewriter, on the first visit only. The hero text (the LCP element) is never hidden.
- **Content** moved to typed `src/content/*.ts`. The old `src/data`, routes and components were removed. `/work`, `/experience`, `/about` and `/contact` now permanently redirect (308) to home anchors.
- **Removed AI/meta copy:** the "editorial study" captions and the "supplied resume" / "SOURCE SCOPE" notes are gone.

## Not done / decisions left to you

- **Contact form:** not added, since you haven't picked a sending service (Resend, Formspree, etc.).
- **Cleanup:** `legacy/`, `public/personal/` (7 MB), `hooks/`, root `lib/` and the 2 unreferenced resume PDFs are still in the repo, waiting on your OK.
- **Not in this build:** custom cursor (it wouldn't add meaning here) and Lenis smooth scroll (native scroll is kept).
- **Blur placeholders:** none. Screenshots load over a neutral surface colour in a fixed-size box, so CLS stays 0.
- **Not tested:** a real screen reader (VoiceOver/NVDA) and a real mid-range Android device. Lighthouse/axe, keyboard-only use of the palette, tabs and timeline, and 375 / 768 / 1280 / 1440 px viewports were checked.

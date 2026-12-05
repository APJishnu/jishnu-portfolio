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
| `projects.ts` → VoteFriar | `[ADD VOTEFRIAR SCREENSHOT — if Techfriar allows it]`, `[ADD A CHALLENGE]`, `[ADD METRIC OR OUTCOME]` |
| `projects.ts` → Okinawa Navi | `[ADD OKINAWA NAVI SCREENSHOT — if JIIXEL ARC allows it]`, `[ADD A CHALLENGE]`, `[ADD OUTCOME]` |
| `projects.ts` → CineMagic | `[ADD CINEMAGIC SCREENSHOT]`, `[ADD YEAR]`, `[ADD A CHALLENGE]` |

To add a screenshot, put the file in `public/work/<slug>/`, then set `src`, `width` and `height` on the screenshot entry and remove `placeholder`.

Notes on screenshots:
- **Revalo:** 4 real screenshots were captured from revalo.jishnuap.in (report, flow, method, phone) and are in `public/work/revalo/`. Replace them whenever the product changes.
- **CineMagic:** I didn't capture this one. The live listing currently shows "No movies available", and the carousel uses studio poster art. Fix the listing and add your own screenshot.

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

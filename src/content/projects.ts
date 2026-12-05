import type { Skill } from "./skills";

export type ProjectKind = "independent" | "company" | "personal";

/**
 * mine   — I built and own this layer
 * shared — I built parts of this layer with the team
 * team   — the team owns this layer; I worked against it
 */
export type Ownership = "mine" | "shared" | "team";

export interface Screenshot {
  /** Tab label in the gallery. */
  label?: string;
  /** Path under /public. Leave undefined to show a placeholder. */
  src?: string;
  alt: string;
  width: number;
  height: number;
  /** Text shown in the placeholder box until `src` is set. */
  placeholder?: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  kind: ProjectKind;
  company?: string;
  period: string;
  liveUrl?: string;
  featured?: boolean;
  /** The problem, in one or two sentences. */
  problem: string;
  /** What I did, in one sentence. */
  role: string;
  /** Short ordered steps explaining how it works. */
  howItWorks: readonly { title: string; detail: string }[];
  features: readonly string[];
  decisions: readonly { title: string; detail: string }[];
  outcome: string;
  stack: readonly Skill[];
  architecture: readonly { layer: string; tech: string; ownership: Ownership }[];
  screenshots: readonly Screenshot[];
}

export const projects: readonly Project[] = [
  {
    slug: "revalo",
    title: "Revalo",
    tagline: "Car resale valuation for India",
    kind: "independent",
    period: "2026 — live",
    liveUrl: "https://revalo.jishnuap.in",
    featured: true,
    problem:
      "Most used-car price checkers give you one number and no reason for it. People selling a car want to know the likely range, how sure the estimate is, and what is pushing the price up or down.",
    role: "I designed, built and deployed it on my own — interface, API, data and hosting — and I keep developing it.",
    howItWorks: [
      { title: "Identify the car", detail: "Make, model, variant and year, with specs shown to confirm the match." },
      { title: "Describe its use", detail: "Owners, odometer reading and condition. Unusual mileage for the age gets flagged." },
      { title: "Set the city", detail: "The same car is worth different amounts in different cities." },
      { title: "Calculate", detail: "A valuation engine adjusts a base price for each answer. Every adjustment is kept as a named factor." },
      { title: "Read the report", detail: "Estimate, low–high range, a confidence score, and each factor that moved the price." },
      { title: "Explain", detail: "An AI model reads the finished result and explains it in plain words. It never changes the number." },
      { title: "Save", detail: "Drafts and reports are stored per account, so you can stop halfway and come back." },
    ],
    features: [
      "Seven-question valuation flow with progress saved as you go",
      "Estimate shown inside a low–high range with a confidence score",
      "Factor breakdown: age, kilometres, ownership, condition, city demand",
      "AI-written explanation, kept separate from the calculation",
      "Accounts with saved drafts and valuation history",
    ],
    decisions: [
      {
        title: "Keep the maths and the AI apart",
        detail:
          "The price comes from a deterministic engine; the AI only explains a finished result. If the explanation and the numbers ever disagree, the numbers win — and the report says so.",
      },
      {
        title: "Show uncertainty instead of hiding it",
        detail:
          "When there are fewer comparable listings, the range widens and the confidence score drops. A single confident number would look nicer and be less honest.",
      },
      {
        title: "Save every step",
        detail: "A seven-question form is long on a phone. Saving drafts to the account means nobody has to start over.",
      },
      {
        title: "[ADD A CHALLENGE]",
        detail: "[ADD — a hard bug, performance problem or trade-off you hit while building Revalo, and how you solved it.]",
      },
    ],
    outcome: "Live at revalo.jishnuap.in for car valuations; more vehicle types are in development. [ADD METRIC — e.g. valuations run or accounts created]",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Fastify", "MongoDB"],
    architecture: [
      { layer: "Interface", tech: "Next.js · TypeScript · Tailwind", ownership: "mine" },
      { layer: "API", tech: "Node.js · Fastify · auth", ownership: "mine" },
      { layer: "Data", tech: "MongoDB · drafts · history", ownership: "mine" },
      { layer: "Deploy", tech: "revalo.jishnuap.in", ownership: "mine" },
    ],
    screenshots: [
      { label: "Report", src: "/work/revalo/home.jpg", alt: "Revalo home page showing a sample report: ₹9,40,000 estimate with low and high range, confidence meter and price factors", width: 1440, height: 900 },
      { label: "Flow", src: "/work/revalo/how-it-works.jpg", alt: "Revalo ‘How it works’ section with four steps: identify the car, describe its use, set the location, read the report", width: 1440, height: 800 },
      { label: "Method", src: "/work/revalo/method.jpg", alt: "Revalo method section comparing the calculation with the AI-written explanation", width: 1440, height: 820 },
      { label: "Phone", src: "/work/revalo/mobile.jpg", alt: "Revalo home page on a phone", width: 780, height: 1688 },
    ],
  },
  {
    slug: "votefriar",
    title: "VoteFriar",
    tagline: "Real-time voting and polling",
    kind: "company",
    company: "Techfriar",
    period: "2024 — 2025",
    problem: "Organisers needed to run configurable votes and polls and watch results arrive as people voted, without refreshing.",
    role: "As part of the Techfriar team I built frontend and backend features, including live result updates over Server-Sent Events.",
    howItWorks: [
      { title: "Configure", detail: "An admin sets up a vote or poll and its options." },
      { title: "Vote", detail: "Participants cast votes through the web app." },
      { title: "Stream", detail: "The server pushes new results to open dashboards over Server-Sent Events." },
    ],
    features: [
      "Configurable voting and polling workflows",
      "Administrator result views",
      "Live updates over Server-Sent Events",
    ],
    decisions: [
      {
        title: "Server-Sent Events for live results",
        detail: "Results only flow from server to browser, so a one-way event stream is enough — no WebSocket layer to run.",
      },
      {
        title: "[ADD A CHALLENGE]",
        detail: "[ADD — something you solved on VoteFriar: reconnects, ordering, load, a tricky API.]",
      },
    ],
    outcome: "Company product. [ADD METRIC OR OUTCOME — only if you're allowed to share it]",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Server-Sent Events", "BullMQ"],
    architecture: [
      { layer: "Interface", tech: "Next.js · TypeScript", ownership: "shared" },
      { layer: "API", tech: "Node.js · Express", ownership: "shared" },
      { layer: "Live updates", tech: "Server-Sent Events", ownership: "shared" },
      { layer: "Data", tech: "PostgreSQL", ownership: "shared" },
      { layer: "Queue", tech: "BullMQ", ownership: "team" },
    ],
    screenshots: [
      { alt: "VoteFriar results screen", width: 1440, height: 900, placeholder: "[ADD VOTEFRIAR SCREENSHOT — if Techfriar allows it]" },
    ],
  },
  {
    slug: "okinawa-navi",
    title: "Okinawa Navi",
    tagline: "Admin app for a content platform",
    kind: "company",
    company: "JIIXEL ARC",
    period: "2026 — now",
    problem: "A content-sharing platform needs an admin application where editors create, edit and manage content and media reliably.",
    role: "I build frontend features for the admin application: forms, data tables, media uploads and editing workflows.",
    howItWorks: [
      { title: "Fetch", detail: "Screens load server data through TanStack Query, with caching and refetching handled in one place." },
      { title: "Edit", detail: "Forms run on React Hook Form with Yup schemas, so validation happens before anything is sent." },
      { title: "Save", detail: "Changes go to the backend API; tables and detail views update from the query cache." },
    ],
    features: [
      "Content-management forms and editing workflows",
      "Data tables for browsing and managing content",
      "Media upload controls",
      "Client-side validation with React Hook Form and Yup",
    ],
    decisions: [
      {
        title: "One place for server state",
        detail: "TanStack Query owns fetching, caching and invalidation, so components stay focused on the UI.",
      },
      {
        title: "[ADD A CHALLENGE]",
        detail: "[ADD — a component, form or table problem you solved on the admin app.]",
      },
    ],
    outcome: "Company product in active development. [ADD OUTCOME — only if you're allowed to share it]",
    stack: ["Next.js", "React", "TypeScript", "Material UI", "TanStack Query", "React Hook Form", "NestJS"],
    architecture: [
      { layer: "Admin interface", tech: "Next.js · React · Material UI", ownership: "shared" },
      { layer: "Server state & forms", tech: "TanStack Query · React Hook Form · Yup", ownership: "shared" },
      { layer: "API", tech: "NestJS", ownership: "team" },
    ],
    screenshots: [
      { alt: "Okinawa Navi admin screen", width: 1440, height: 900, placeholder: "[ADD OKINAWA NAVI SCREENSHOT — if JIIXEL ARC allows it]" },
    ],
  },
  {
    slug: "cinemagic",
    title: "CineMagic",
    tagline: "Movie ticket booking",
    kind: "personal",
    period: "[ADD YEAR]",
    liveUrl: "https://techfriar-week5-movie-ticket-booking-app.vercel.app/",
    problem: "A full booking flow — browse films, pick seats, pay, manage bookings — is a good test of everything a full-stack app needs.",
    role: "I built it end to end: the booking interface, the API, authentication and the Razorpay payment integration.",
    howItWorks: [
      { title: "Browse", detail: "Movie listings and showtimes." },
      { title: "Select seats", detail: "Choose seats for a show." },
      { title: "Pay", detail: "Checkout through Razorpay." },
      { title: "Manage", detail: "Signed-in users see and manage their bookings; admins have their own role." },
    ],
    features: [
      "Movie listings and seat selection",
      "JWT authentication with role-based access",
      "Razorpay payments",
      "Booking management",
    ],
    decisions: [
      {
        title: "Roles from the start",
        detail: "User and admin roles are enforced on the API with JWT claims, not just hidden in the UI.",
      },
      {
        title: "[ADD A CHALLENGE]",
        detail: "[ADD — e.g. how you handled two people picking the same seat, or payment confirmation.]",
      },
    ],
    outcome: "Live demo on Vercel.",
    stack: ["Next.js", "Node.js", "MongoDB", "TanStack Query", "Razorpay", "JWT & RBAC"],
    architecture: [
      { layer: "Interface", tech: "Next.js · TanStack Query", ownership: "mine" },
      { layer: "API", tech: "Node.js · JWT", ownership: "mine" },
      { layer: "Payments", tech: "Razorpay", ownership: "mine" },
      { layer: "Data", tech: "MongoDB", ownership: "mine" },
    ],
    screenshots: [
      { alt: "CineMagic movie listing page", width: 1440, height: 900, placeholder: "[ADD CINEMAGIC SCREENSHOT]" },
    ],
  },
] as const;

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const kindLabel = (p: Pick<Project, "kind" | "company">) =>
  p.kind === "company" ? `Company work · ${p.company}` : p.kind === "independent" ? "Independent product" : "Personal project";

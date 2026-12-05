export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  location: string;
  start: string; // YYYY-MM
  end: string | null; // null = present
  /** One line: what you owned there. */
  owned: string;
  /** Impact bullets: start with a verb; wrap the key result in **double asterisks**. */
  highlights: readonly string[];
  stack: readonly string[];
  /** Slug of a project on this site you worked on there. */
  project?: string;
}

export const experience: readonly ExperienceEntry[] = [
  {
    id: "jiixel-arc",
    company: "JIIXEL ARC",
    role: "Full-Stack Developer",
    location: "Bengaluru",
    start: "2026-01",
    end: null,
    owned: "Frontend of the Okinawa Navi admin application — forms, tables, media uploads and editing flows.",
    highlights: [
      "Build **reusable components, data tables and content-editing screens** in Next.js, TypeScript and Material UI.",
      "Handle **server state with TanStack Query** and form state and validation with React Hook Form and Yup.",
      "Integrate backend APIs and **ship features** on Next.js, React, PHP and Laravel codebases.",
    ],
    stack: ["Next.js", "TypeScript", "Material UI", "TanStack Query", "React Hook Form", "Laravel"],
    project: "okinawa-navi",
  },
  {
    id: "techfriar",
    company: "Techfriar Technologies",
    role: "Full-Stack Developer",
    location: "Infopark, Kochi",
    start: "2024-08",
    end: "2025-12",
    owned: "Product features end to end — REST APIs, auth and access control, payments, and real-time updates on VoteFriar.",
    highlights: [
      "Added **real-time result updates** to VoteFriar with Server-Sent Events, across frontend and backend.",
      "Designed and integrated **REST APIs** on Node.js, Express, MongoDB and PostgreSQL.",
      "Implemented **JWT authentication and role-based access control**.",
      "Integrated **Razorpay**: order creation, payment processing and webhook handling.",
    ],
    stack: ["Next.js", "Node.js", "Express", "MongoDB", "PostgreSQL", "Razorpay"],
    project: "votefriar",
  },
] as const;

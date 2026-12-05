/**
 * Skills, grouped. Project `stack` arrays reference these exact names, which is
 * how the Stack section knows which projects use which skill.
 */
export const skillGroups = [
  {
    id: "frontend",
    title: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Material UI", "TanStack Query", "React Hook Form"],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    items: ["Node.js", "Express", "Fastify", "NestJS", "REST APIs", "Server-Sent Events", "PHP / Laravel"],
  },
  {
    id: "data",
    title: "Data & Systems",
    items: ["MongoDB", "PostgreSQL", "Redis", "BullMQ", "JWT & RBAC", "Razorpay", "Docker"],
  },
] as const;

export type SkillGroupId = (typeof skillGroups)[number]["id"];
export type Skill = (typeof skillGroups)[number]["items"][number];

/** Shown under the groups as "also worked with". Not linked to projects. */
export const otherTools = ["Redux", "Yup", "MySQL", "Prisma", "Mongoose", "OAuth 2.0", "Webhooks", "Git", "Postman", "Vercel", "Render"] as const;

/** The logo row under the hero ("Tech stack" card). Names must exist in skillGroups. */
export const coreStack: readonly Skill[] = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "NestJS",
  "PHP / Laravel",
  "MongoDB",
  "PostgreSQL",
];

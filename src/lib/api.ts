import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { getProject, projects, type Project } from "@/content/projects";
import { otherTools, skillGroups } from "@/content/skills";

/**
 * Single source for every public JSON endpoint AND for the "raw response"
 * views on the page, so what you see under "View response" is byte-for-byte
 * what `curl https://jishnuap.in/api/...` returns.
 */

const abs = (path: string) => (path.startsWith("http") ? path : `${profile.siteUrl}${path}`);

export function profileResponse() {
  return {
    name: profile.name,
    role: profile.role,
    location: profile.location,
    pitch: profile.pitch,
    current: { company: profile.current.company, title: profile.current.title, since: profile.current.since },
    ...(profile.availability.show ? { available: profile.availability.label } : {}),
    links: {
      github: profile.links.github,
      linkedin: profile.links.linkedin,
      email: `mailto:${profile.email}`,
      resume: abs(profile.resume.href),
    },
  };
}

const projectSummary = (p: Project) => ({
  slug: p.slug,
  title: p.title,
  tagline: p.tagline,
  type: p.kind,
  ...(p.company ? { company: p.company } : {}),
  period: p.period,
  stack: p.stack,
  ...(p.liveUrl ? { live: p.liveUrl } : {}),
  url: abs(`/work/${p.slug}`),
});

export function projectsResponse(filter?: { featured?: boolean }) {
  const list = filter?.featured === undefined ? projects : projects.filter((p) => Boolean(p.featured) === filter.featured);
  return { count: list.length, projects: list.map(projectSummary) };
}

export function projectResponse(slug: string) {
  const p = getProject(slug);
  if (!p) return null;
  return {
    ...projectSummary(p),
    problem: p.problem,
    role: p.role,
    flow: p.howItWorks.map((s) => s.title),
    features: p.features,
    architecture: p.architecture.map((a) => ({ layer: a.layer, tech: a.tech, owner: a.ownership })),
    outcome: p.outcome,
  };
}

export function experienceResponse() {
  return {
    roles: experience.map((e) => ({
      company: e.company,
      role: e.role,
      location: e.location,
      start: e.start,
      end: e.end,
      owned: e.owned,
      stack: e.stack,
    })),
  };
}

export function stackResponse() {
  return {
    groups: skillGroups.map((g) => ({
      group: g.title,
      skills: g.items.map((skill) => ({
        name: skill,
        usedIn: projects.filter((p) => (p.stack as readonly string[]).includes(skill)).map((p) => p.slug),
      })),
    })),
    alsoUsed: otherTools,
  };
}

export function aboutResponse() {
  return {
    name: profile.name,
    from: profile.location,
    workingSince: "2024-08",
    education: profile.education,
  };
}

export function contactResponse() {
  return {
    email: profile.email,
    linkedin: profile.links.linkedin,
    github: profile.links.github,
    resume: abs(profile.resume.href),
  };
}

/** Index served at /api */
export const endpoints = [
  { method: "GET", path: "/api/jishnu", description: "Profile" },
  { method: "GET", path: "/api/projects", description: "All projects" },
  ...projects.map((p) => ({ method: "GET", path: `/api/projects/${p.slug}`, description: p.title })),
  { method: "GET", path: "/api/experience", description: "Work history" },
  { method: "GET", path: "/api/stack", description: "Skills and where they’re used" },
  { method: "GET", path: "/api/about", description: "Background" },
  { method: "GET", path: "/api/contact", description: "How to reach me" },
] as const;

export const jsonBytes = (data: unknown) => new TextEncoder().encode(JSON.stringify(data, null, 2) + "\n").length;
export const formatBytes = (n: number) => (n < 1000 ? `${n} B` : `${(n / 1000).toFixed(1)} kB`);

export const apiHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Cache-Control": "public, max-age=300, s-maxage=86400",
};

export const serialize = (data: unknown) => JSON.stringify(data, null, 2);

export function jsonResponse(data: unknown, status = 200) {
  return new Response(serialize(data) + "\n", {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...apiHeaders },
  });
}

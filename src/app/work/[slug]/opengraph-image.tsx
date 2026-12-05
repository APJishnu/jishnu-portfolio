import { getProject, kindLabel, projects } from "@/content/projects";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Project case study by Jishnu A P";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug) ?? projects[0]!;
  return ogImage({ path: `/api/projects/${p.slug}`, title: p.title, subtitle: p.tagline, foot: `${kindLabel(p)} · Jishnu A P` });
}

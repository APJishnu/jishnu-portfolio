import { jsonResponse, projectResponse } from "@/lib/api";
import { projects } from "@/content/projects";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = projectResponse(slug);
  return data ? jsonResponse(data) : jsonResponse({ error: "Not found", slug }, 404);
}

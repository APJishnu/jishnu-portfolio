import { Gallery } from "@/components/projects/gallery";
import { BrowserFrame, Shot } from "@/components/ui/shot";
import { Illustration } from "@/components/visuals/illustrations";
import type { Project } from "@/content/projects";

/** Real screenshots when we have them; otherwise the project's custom illustration. */
export function ProjectVisual({ project, priority = false, sizes }: { project: Project; priority?: boolean; sizes?: string }) {
  const shots = project.screenshots.filter((s) => s.src);
  const url = project.liveUrl?.replace(/^https?:\/\//, "").replace(/\/$/, "") ?? project.slug;

  if (shots.length > 1) return <Gallery url={url} shots={shots} priority={priority} />;
  if (shots[0]) {
    return (
      <BrowserFrame url={url}>
        <Shot shot={shots[0]} sizes={sizes ?? "(min-width: 1200px) 760px, 94vw"} priority={priority} />
      </BrowserFrame>
    );
  }
  if (project.illustration) return <Illustration kind={project.illustration} />;
  return null;
}

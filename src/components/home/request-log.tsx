import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { skillGroups } from "@/content/skills";
import { formatBytes, jsonBytes, aboutResponse, contactResponse, experienceResponse, projectsResponse, stackResponse } from "@/lib/api";

/**
 * A band between the intro and the work: a log of the requests this page makes,
 * scrolling like a terminal tail, over a big outlined line that drifts with the scroll.
 * Decorative (the same facts are in the sections), so it is hidden from screen readers.
 */
export function RequestLog() {
  const skills = skillGroups.reduce((n, g) => n + g.items.length, 0);
  const lines = [
    { path: "/api/projects", note: `${projects.length} projects`, size: formatBytes(jsonBytes(projectsResponse())) },
    { path: "/api/experience", note: `${experience.length} companies`, size: formatBytes(jsonBytes(experienceResponse())) },
    { path: "/api/stack", note: `${skills} skills`, size: formatBytes(jsonBytes(stackResponse())) },
    { path: "/api/about", note: "Kerala, India", size: formatBytes(jsonBytes(aboutResponse())) },
    { path: "/api/contact", note: "email · LinkedIn · GitHub", size: formatBytes(jsonBytes(contactResponse())) },
  ];
  const words = ["Next.js", "React", "TypeScript", "Node.js", "NestJS", "Laravel", "MongoDB", "PostgreSQL"];

  return (
    <div className="reqlog" aria-hidden="true">
      <div className="reqlog-big">
        {[0, 1].map((k) => (
          <span key={k}>
            {/* Drawn with ::before so the outlined text isn't treated as body text. */}
            {words.map((w) => (
              <span key={w} data-t={w} />
            ))}
          </span>
        ))}
      </div>
      <div className="reqlog-tail">
        <div className="reqlog-run">
          {[0, 1].map((k) => (
            <span key={k} className="reqlog-set">
              {lines.map((l) => (
                <span key={l.path} className="reqlog-line">
                  <b>200</b> GET <code>{l.path}</code> <em>{l.note}</em> <small>{l.size}</small>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

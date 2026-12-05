import type { Ownership, Project } from "@/content/projects";
import { kindLabel } from "@/content/projects";

export function KindBadge({ project }: { project: Pick<Project, "kind" | "company"> }) {
  return <span className={`kind kind-${project.kind}`}>{kindLabel(project)}</span>;
}

/** Numbered flow. Steps light up in sequence when the section is revealed. */
export function Flow({ steps }: { steps: Project["howItWorks"] }) {
  return (
    <ol className="flow" style={{ ["--steps" as string]: steps.length }}>
      {steps.map((s, i) => (
        <li key={s.title} className="flow-step" style={{ ["--s" as string]: i }}>
          <span className="flow-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
          <h4 className="flow-title">{s.title}</h4>
          <p className="flow-detail">{s.detail}</p>
        </li>
      ))}
    </ol>
  );
}

/**
 * The request path through a project's layers, e.g. Next.js → Fastify → MongoDB.
 * A packet travels along it on hover/focus (and once on reveal).
 */
export function RequestPath({ layers }: { layers: Project["architecture"] }) {
  return (
    <div className="req-path-line">
      <span className="sr-only">Request path: {layers.map((l) => l.tech.split(" · ")[0]).join(", then ")}</span>
      <span className="packet" aria-hidden="true" />
      {layers.map((l, i) => (
        <span key={l.layer} className="req-node-wrap" aria-hidden="true">
          {i > 0 && <span className="req-arrow">→</span>}
          <span className={`req-node own-${l.ownership}`}>{l.tech.split(" · ")[0]}</span>
        </span>
      ))}
    </div>
  );
}

const ownershipText: Record<Ownership, string> = {
  mine: "I built this",
  shared: "I worked on this with the team",
  team: "Built by the team",
};

/** Layered architecture, coloured by what I owned. */
export function Architecture({ layers }: { layers: Project["architecture"] }) {
  return (
    <div className="arch">
      <ol className="arch-layers">
        {layers.map((l, i) => (
          <li key={l.layer} className={`arch-layer own-${l.ownership}`} style={{ ["--s" as string]: i }}>
            <span className="arch-name">{l.layer}</span>
            <span className="arch-tech">{l.tech}</span>
            <span className="arch-owner">{ownershipText[l.ownership]}</span>
          </li>
        ))}
      </ol>
      <ul className="arch-legend" aria-label="Legend">
        {(Object.keys(ownershipText) as Ownership[])
          .filter((o) => layers.some((l) => l.ownership === o))
          .map((o) => (
            <li key={o} className={`own-${o}`}>
              <span className="arch-swatch" aria-hidden="true" />
              {ownershipText[o]}
            </li>
          ))}
      </ul>
    </div>
  );
}

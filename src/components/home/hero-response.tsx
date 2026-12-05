"use client";

import { Copy, CornerRightDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { copyEmail } from "@/lib/client-actions";

type Data = Record<string, string>;

/**
 * The hero's one signature element: the response of GET /api/jishnu.
 * It streams in line by line on load; three keys are actions:
 *  - "current"  → scrolls to Experience
 *  - "building" → opens the case study
 *  - "contact"  → copies the email (toast)
 */
export function HeroResponse({ data, buildingHref }: { data: Data; buildingHref?: string }) {
  const entries = Object.entries(data);
  const bytes = new TextEncoder().encode(JSON.stringify(data, null, 2)).length;

  const row = (key: string, value: string, last: boolean): ReactNode => {
    const body = (
      <>
        <span className="j-k">&quot;{key}&quot;</span>
        <span className="j-p">: </span>
        <span className="j-s">&quot;{value}&quot;</span>
        {!last && <span className="j-p">,</span>}
      </>
    );
    if (key === "current")
      return (
        <a className="rl-act" href="#experience">
          <span className="rl-code">{body}</span>
          <span className="rl-hint">
            <span className="rl-hint-text">Experience</span> <CornerRightDown size={13} aria-hidden="true" />
          </span>
        </a>
      );
    if (key === "building" && buildingHref)
      return (
        <Link className="rl-act" href={buildingHref}>
          <span className="rl-code">{body}</span>
          <span className="rl-hint">
            <span className="rl-hint-text">Case study</span> <ArrowUpRight size={13} aria-hidden="true" />
          </span>
        </Link>
      );
    if (key === "contact")
      return (
        <button type="button" className="rl-act" onClick={() => void copyEmail()}>
          <span className="rl-code">{body}</span>
          <span className="rl-hint">
            <span className="rl-hint-text">Copy</span> <Copy size={13} aria-hidden="true" />
          </span>
        </button>
      );
    return <span className="rl-code">{body}</span>;
  };

  return (
    <figure className="api-card" aria-label="Response of GET /api/jishnu">
      <div className="api-card-bar">
        <span className="req-method">GET</span>
        <code className="api-card-path">/api/jishnu</code>
        <span className="api-card-status">
          <span className="live-dot" aria-hidden="true" /> 200 OK
          <span className="api-card-size"> · {bytes} B</span>
        </span>
      </div>
      <div className="api-card-body json-view">
        <span className="rl" style={{ ["--i" as string]: 0 }}>
          <span className="j-p">{"{"}</span>
        </span>
        {entries.map(([k, v], i) => (
          <span key={k} className="rl rl-entry" data-link={k} style={{ ["--i" as string]: i + 1 }}>
            {row(k, v, i === entries.length - 1)}
          </span>
        ))}
        <span className="rl" style={{ ["--i" as string]: entries.length + 1 }}>
          <span className="j-p">{"}"}</span>
        </span>
      </div>
      <figcaption className="api-card-foot">
        <a className="u-link" href="/api/jishnu" target="_blank" rel="noreferrer">
          Full response <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </figcaption>
    </figure>
  );
}

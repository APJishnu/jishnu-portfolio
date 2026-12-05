"use client";

import { Braces, LayoutTemplate } from "lucide-react";
import { Fragment, useCallback, useId, useRef, useState, type ReactNode } from "react";

import { JsonView } from "./json-view";

interface ResponseShellProps {
  id: string;
  index?: string;
  title: string;
  lead?: ReactNode;
  /** "side": sticky header column + content column. "stack": header above full-width content. */
  layout?: "side" | "stack";
  className?: string;
  /** Only the Work section passes this: it adds a "View as JSON" toggle for that endpoint. */
  api?: { path: string };
  children: ReactNode;
}

/** Splits a heading into words that rise in; spaces stay outside the inline-blocks so they never collapse. */
function Words({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <span aria-hidden="true">
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="word">
            <span style={{ ["--w" as string]: i }}>{w}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}

export function ResponseShell({ id, index, title, lead, layout = "side", className = "", api, children }: ResponseShellProps) {
  const [showRaw, setShowRaw] = useState(false);
  const [body, setBody] = useState<unknown>(undefined);
  const [failed, setFailed] = useState(false);
  const inflight = useRef<Promise<void> | null>(null);
  const panelId = useId();

  const request = useCallback(() => {
    if (!api || inflight.current) return inflight.current;
    inflight.current = fetch(api.path, { headers: { Accept: "application/json" } })
      .then(async (res) => setBody(await res.json()))
      .catch(() => {
        setFailed(true);
        inflight.current = null;
      });
    return inflight.current;
  }, [api]);

  return (
    <section id={id} className={`section section-${layout} container ${className}`} aria-labelledby={`${id}-title`} data-reveal>
      <header className="section-head">
        {index && (
          <span className="section-index" aria-hidden="true">
            {index}
          </span>
        )}
        <h2 className="section-title" id={`${id}-title`} aria-label={title}>
          <Words text={title} />
        </h2>
        {lead && <p className="section-lead">{lead}</p>}
        {api && (
          <div className="req-mini">
            <button
              type="button"
              className="req-toggle"
              aria-pressed={showRaw}
              aria-controls={panelId}
              onClick={() => {
                if (!showRaw) void request();
                setShowRaw((v) => !v);
              }}
            >
              {showRaw ? <LayoutTemplate size={15} aria-hidden="true" /> : <Braces size={15} aria-hidden="true" />}
              {showRaw ? "View as page" : "View as JSON"}
            </button>
          </div>
        )}
      </header>

      <div id={panelId} className="section-body">
        {showRaw && api ? (
          <div className="response-raw" key="raw">
            {body === undefined ? (
              <p className="response-loading">{failed ? "Couldn’t reach the endpoint." : "Loading…"}</p>
            ) : (
              <JsonView data={body} className="json-stream" />
            )}
            <a className="response-open u-link" href={api.path} target="_blank" rel="noreferrer">
              Open {api.path} in a new tab ↗
            </a>
          </div>
        ) : (
          <div className="response-rendered" key="rendered">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

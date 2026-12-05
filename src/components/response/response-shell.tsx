"use client";

import { Braces, LayoutTemplate } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";

import { JsonView } from "./json-view";

type Status = { state: "idle" } | { state: "ok"; code: number; ms: number } | { state: "error" };

interface ResponseShellProps {
  id: string;
  index?: string;
  path: string;
  bytes: string;
  title: ReactNode;
  lead?: ReactNode;
  /** "side": sticky header column + content column. "stack": header above full-width content. */
  layout?: "side" | "stack";
  className?: string;
  children: ReactNode;
}

/**
 * A section that is a rendered API response.
 * - When it scrolls into view it makes one real request to its endpoint and shows the measured status.
 * - "View JSON" swaps the rendered content for the body of that same request.
 */
export function ResponseShell({ id, index, path, bytes, title, lead, layout = "side", className = "", children }: ResponseShellProps) {
  const [showRaw, setShowRaw] = useState(false);
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [body, setBody] = useState<unknown>(undefined);
  const inflight = useRef<Promise<void> | null>(null);
  const rootRef = useRef<HTMLElement>(null);
  const panelId = useId();

  const request = useCallback(() => {
    if (inflight.current) return inflight.current;
    const t0 = performance.now();
    inflight.current = fetch(path, { headers: { Accept: "application/json" } })
      .then(async (res) => {
        const json: unknown = await res.json();
        setStatus({ state: "ok", code: res.status, ms: Math.max(1, Math.round(performance.now() - t0)) });
        setBody(json);
      })
      .catch(() => {
        setStatus({ state: "error" });
        inflight.current = null;
      });
    return inflight.current;
  }, [path]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        void request();
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [request]);

  return (
    <section id={id} ref={rootRef} className={`section section-${layout} container ${className}`} aria-labelledby={`${id}-title`} data-reveal>
      <header className="section-head">
        {index && <span className="section-index" aria-hidden="true">{index}</span>}
        <h2 className="section-title" id={`${id}-title`}>
          {typeof title === "string"
            ? title.split(" ").map((word, i, all) => (
                <span key={i} className="word">
                  <span style={{ ["--w" as string]: i }}>{word}</span>
                  {i < all.length - 1 ? " " : ""}
                </span>
              ))
            : title}
        </h2>
        {lead && <p className="section-lead">{lead}</p>}
        <div className="req-mini">
          <span className="req-method">GET</span>
          <code className="req-path">{path}</code>
          <span className={`req-status is-${status.state}`} aria-live="polite">
            {status.state === "idle" && (
              <>
                <span className="req-pending" aria-hidden="true" />
                <span className="sr-only">Requesting</span>
              </>
            )}
            {status.state === "ok" && (
              <>
                <b>{status.code}</b> {status.ms} ms · {bytes}
              </>
            )}
            {status.state === "error" && "offline"}
          </span>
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
            {showRaw ? "View page" : "View JSON"}
          </button>
        </div>
      </header>

      <div id={panelId} className="section-body">
        {showRaw ? (
          <div className="response-raw" key="raw">
            {body === undefined ? (
              <p className="response-loading">{status.state === "error" ? "Couldn’t reach the endpoint." : "Waiting for response…"}</p>
            ) : (
              <JsonView data={body} className="json-stream" />
            )}
            <a className="response-open" href={path} target="_blank" rel="noreferrer">
              Open {path} in a new tab ↗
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

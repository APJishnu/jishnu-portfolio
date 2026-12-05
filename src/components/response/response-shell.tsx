"use client";

import { Braces, LayoutTemplate } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";

import { JsonView } from "./json-view";

type Status = { state: "idle" } | { state: "ok"; code: number; ms: number } | { state: "error"; label: string };

interface ResponseShellProps {
  id: string;
  path: string;
  bytes: string;
  heading: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * A section that is a rendered API response.
 * - The request line pings the real endpoint when it scrolls into view and shows the measured status.
 * - "View response" swaps the rendered layout for the live JSON body of that same request.
 */
export function ResponseShell({ id, path, bytes, heading, children, className = "" }: ResponseShellProps) {
  const [showRaw, setShowRaw] = useState(false);
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [body, setBody] = useState<unknown>(undefined);
  const inflight = useRef<Promise<void> | null>(null);

  // One real request: its timing feeds the status pill, its body feeds "View response".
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
        setStatus({ state: "error", label: "offline" });
        inflight.current = null;
      });
    return inflight.current;
  }, [path]);
  const rootRef = useRef<HTMLElement>(null);
  const panelId = useId();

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
    <section id={id} ref={rootRef} className={`response ${className}`} aria-labelledby={`${id}-title`} data-reveal>
      <div className="req-line">
        <span className="req-method">GET</span>
        <code className="req-path">{path}</code>
        <span className={`req-status is-${status.state}`} aria-live="polite">
          {status.state === "idle" && <span className="req-pending">pending</span>}
          {status.state === "ok" && (
            <>
              <b>{status.code}</b> <span className="req-meta">{status.ms} ms · {bytes}</span>
            </>
          )}
          {status.state === "error" && status.label}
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
          {showRaw ? <LayoutTemplate size={16} aria-hidden="true" /> : <Braces size={16} aria-hidden="true" />}
          <span>{showRaw ? "View page" : "View response"}</span>
        </button>
      </div>

      <div className="response-heading" id={`${id}-title`}>
        {heading}
      </div>

      <div id={panelId} className="response-body">
        {showRaw ? (
          <div className="response-raw" key="raw">
            {body === undefined ? (
              <p className="response-loading">{status.state === "error" ? "Couldn’t reach the endpoint." : "Waiting for response…"}</p>
            ) : (
              <JsonView data={body} className="json-stream" />
            )}
            <a className="response-open" href={path} target="_blank" rel="noreferrer">
              Open {path} in a new tab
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

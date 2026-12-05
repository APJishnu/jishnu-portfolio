import type { ReactNode } from "react";

import { formatBytes, jsonBytes } from "@/lib/api";
import { ResponseShell } from "./response-shell";

interface EndpointProps {
  id: string;
  path: string;
  data: unknown;
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** Server wrapper: renders the section; `data` is only used here to report the response size. */
export function Endpoint({ id, path, data, title, lead, className, children }: EndpointProps) {
  return (
    <ResponseShell
      id={id}
      path={path}
      bytes={formatBytes(jsonBytes(data))}
      className={className}
      heading={
        <>
          <h2 className="section-title">{title}</h2>
          {lead && <p className="section-lead">{lead}</p>}
        </>
      }
    >
      {children}
    </ResponseShell>
  );
}

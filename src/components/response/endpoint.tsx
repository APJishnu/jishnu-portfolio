import type { ReactNode } from "react";

import { ResponseShell } from "./response-shell";

interface EndpointProps {
  id: string;
  index?: string;
  title: string;
  lead?: ReactNode;
  layout?: "side" | "stack";
  className?: string;
  /** Adds the "View as JSON" toggle (Work section only). */
  api?: { path: string };
  children: ReactNode;
}

/** A home-page section. The API metaphor lives only in the hero card and Work's JSON toggle. */
export function Endpoint(props: EndpointProps) {
  return <ResponseShell {...props} />;
}

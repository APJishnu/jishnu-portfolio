import type { ReactNode } from "react";

import { formatBytes, jsonBytes } from "@/lib/api";
import { ResponseShell } from "./response-shell";

interface EndpointProps {
  id: string;
  index?: string;
  path: string;
  /** Only used here, to report the response size in the request line. */
  data: unknown;
  title: ReactNode;
  lead?: ReactNode;
  layout?: "side" | "stack";
  className?: string;
  children: ReactNode;
}

export function Endpoint({ data, ...props }: EndpointProps) {
  return <ResponseShell bytes={formatBytes(jsonBytes(data))} {...props} />;
}

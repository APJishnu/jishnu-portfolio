"use client";

import { useEffect } from "react";

let hydrated = false;

/**
 * Remounts on every navigation. The enter animation runs only for client-side
 * navigations — never on the first paint, so the initial content is never hidden.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const animate = hydrated;
  useEffect(() => {
    hydrated = true;
    if (animate) document.getElementById("main")?.focus({ preventScroll: true });
  }, [animate]);
  return <div className={animate ? "page page-enter" : "page"}>{children}</div>;
}

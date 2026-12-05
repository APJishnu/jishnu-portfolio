"use client";

import { Children, useId, useState, type ReactNode } from "react";

/**
 * Impact bullets. On phones, lists longer than two collapse behind "Show more"
 * (CSS hides the extra items only when JS is running and the list is closed).
 */
export function ExpPoints({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const count = Children.count(children);
  return (
    <>
      <ul id={id} className={`exp-points${open ? " is-open" : ""}`}>
        {children}
      </ul>
      {count > 2 && (
        <button type="button" className="exp-more" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)}>
          {open ? "Show less" : `Show ${count - 2} more`}
        </button>
      )}
    </>
  );
}

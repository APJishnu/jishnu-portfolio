"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

/**
 * On phones and tablets the hero response is shown as a preview (first lines, faded).
 * This button opens the full body; the hidden lines then stream in.
 * Hidden by CSS at ≥ 1024px, where the full response always shows.
 */
export function HeroExpand({ controls, bytes }: { controls: string; bytes: string }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      className="hero-expand"
      aria-expanded={open}
      aria-controls={controls}
      onClick={(e) => {
        const next = !open;
        setOpen(next);
        e.currentTarget.closest(".hero-response")?.toggleAttribute("data-open", next);
      }}
    >
      {open ? "Show less" : `Show full response · ${bytes}`}
      <ChevronDown size={16} aria-hidden="true" />
    </button>
  );
}

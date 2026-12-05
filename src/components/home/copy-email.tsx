"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

import { copyEmail } from "@/lib/client-actions";

export function CopyEmail() {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="btn btn-primary copy-btn"
      data-magnetic
      onClick={async () => {
        if (!(await copyEmail())) return;
        setDone(true);
        window.setTimeout(() => setDone(false), 2000);
      }}
    >
      <span className="copy-icon" data-done={done} aria-hidden="true">
        <Copy size={18} />
        <Check size={18} />
      </span>
      {done ? "Copied" : "Copy email"}
    </button>
  );
}

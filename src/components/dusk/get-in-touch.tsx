"use client";

import { Copy, ExternalLink, Mail, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { profile } from "@/content/profile";
import { copyEmail } from "@/lib/client-actions";

const subject = encodeURIComponent("Hello Jishnu");
const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${subject}`;

/**
 * A bare mailto: link does nothing on devices with no mail app set up, with no
 * feedback at all. The button opens a small menu instead, so every tap gets a
 * response and a route that works: the mail app, Gmail in the browser, or copy.
 */
export function GetInTouch() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    first.current?.focus();
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        root.current?.querySelector<HTMLButtonElement>(".dk-touch-btn")?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="dk-touch">
      <button
        type="button"
        className="dk-btn dk-btn-primary dk-touch-btn"
        aria-expanded={open}
        aria-controls="dk-touch-menu"
        onClick={() => setOpen((v) => !v)}
      >
        <Send size={17} aria-hidden="true" /> Get in touch
      </button>

      <div id="dk-touch-menu" className="dk-touch-menu" hidden={!open}>
        <a ref={first} href={`mailto:${profile.email}?subject=${subject}`} onClick={() => setOpen(false)}>
          <Mail size={18} aria-hidden="true" />
          <span>
            <b>Open mail app</b>
            <small>{profile.email}</small>
          </span>
        </a>
        <a href={gmail} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
          <ExternalLink size={18} aria-hidden="true" />
          <span>
            <b>Write in Gmail</b>
            <small>Opens in a new tab</small>
          </span>
        </a>
        <button
          type="button"
          onClick={() => {
            void copyEmail();
            setOpen(false);
          }}
        >
          <Copy size={18} aria-hidden="true" />
          <span>
            <b>Copy email address</b>
            <small>Paste it into any mail app</small>
          </span>
        </button>
      </div>
    </div>
  );
}

"use client";

import { ArrowUpRight, Download, Github, Linkedin, Mail, Menu, Moon, Search, Sun, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { profile } from "@/content/profile";
import { openPalette, toggleTheme } from "@/lib/client-actions";
import { navSections, sections } from "@/lib/site";
import { useActiveSection } from "@/lib/use-active-section";

export function ThemeToggle() {
  return (
    <button type="button" className="icon-btn theme-toggle" aria-label="Toggle dark theme" onClick={() => toggleTheme()}>
      <Moon className="when-light" size={18} aria-hidden="true" />
      <Sun className="when-dark" size={18} aria-hidden="true" />
    </button>
  );
}

/** Phones and tablets: one top bar with a menu sheet (no bottom tab bar). */
function MobileMenu({ active }: { active: string | null }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLAnchorElement>(null);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    first.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.documentElement.classList.add("menu-open");
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
      button.current?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={button}
        type="button"
        className="icon-btn nav-menu"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="menu-sheet"
        onClick={() => setOpen(true)}
      >
        <Menu size={20} aria-hidden="true" />
      </button>
      {mounted &&
        createPortal(
          <div className={`menu${open ? " is-open" : ""}`} inert={!open} aria-hidden={!open}>
            <button type="button" className="menu-scrim" aria-label="Close menu" tabIndex={-1} onClick={() => setOpen(false)} />
            <div className="menu-sheet" id="menu-sheet" role="dialog" aria-modal="true" aria-label="Menu">
              <div className="menu-head">
                <span className="menu-title">Menu</span>
                <button type="button" className="icon-btn" aria-label="Close menu" onClick={() => setOpen(false)}>
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
              <nav aria-label="Sections">
                <ul className="menu-links">
                  {sections.map((s, i) => (
                    <li key={s.id} style={{ ["--i" as string]: i }}>
                      <Link
                        ref={i === 0 ? first : undefined}
                        href={`/#${s.id}`}
                        aria-current={active === s.id ? "true" : undefined}
                        onClick={() => setOpen(false)}
                      >
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="menu-foot">
                <a className="btn btn-ghost btn-sm" href={profile.resume.href} download={profile.resume.filename}>
                  <Download size={16} aria-hidden="true" /> Resume
                </a>
                <a className="icon-btn" href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
                  <Github size={20} aria-hidden="true" />
                </a>
                <a className="icon-btn" href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
                  <Linkedin size={20} aria-hidden="true" />
                </a>
                <a className="icon-btn" href={`mailto:${profile.email}`} aria-label={`Email ${profile.name}`}>
                  <Mail size={20} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

export function SiteNav() {
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [mod, setMod] = useState("⌘");
  const [hover, setHover] = useState<string | null>(null);
  const links = useRef<HTMLElement>(null);

  // A neutral pill glides to the hovered link, or back to the section you're in.
  const target = hover ?? active;
  useLayoutEffect(() => {
    const nav = links.current;
    if (!nav) return;
    const place = () => {
      const a = target ? nav.querySelector<HTMLElement>(`[data-id="${target}"]`) : null;
      nav.style.setProperty("--x", `${a ? a.offsetLeft : 0}px`);
      nav.style.setProperty("--w", `${a ? a.offsetWidth : 0}px`);
      nav.toggleAttribute("data-on", !!a);
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [target]);

  useEffect(() => {
    if (!/Mac|iPhone|iPad/.test(navigator.platform)) setMod("Ctrl");
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}`}>
      <div className="nav-shell container">
        <div className="nav-inner">
          <Link href="/" className="brand">
            <span className="brand-mono" aria-hidden="true">
              J
            </span>
            <span className="brand-name">{profile.name}</span>
          </Link>

          <nav ref={links} className="nav-links" aria-label="Main" onPointerLeave={() => setHover(null)}>
            <span className="nav-indicator" aria-hidden="true" />
            {navSections.map((s) => (
              <Link
                key={s.id}
                data-id={s.id}
                href={`/#${s.id}`}
                aria-current={active === s.id ? "true" : undefined}
                onPointerEnter={() => setHover(s.id)}
                onFocus={() => setHover(s.id)}
                onBlur={() => setHover(null)}
              >
                {s.label}
              </Link>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn palette-btn"
              onClick={openPalette}
              aria-label="Search and jump"
              aria-keyshortcuts="Meta+K Control+K"
              title={`Search (${mod} K)`}
            >
              <Search size={18} aria-hidden="true" />
            </button>
            <ThemeToggle />
            <Link className="btn btn-sm btn-ink nav-cta" href="/#contact">
              Let’s talk <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <MobileMenu active={active} />
          </div>
          <span className="scroll-progress" aria-hidden="true" />
        </div>
      </div>
    </header>
  );
}

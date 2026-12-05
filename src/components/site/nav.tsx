"use client";

import { ArrowUpRight, Github, Linkedin, Moon, Search, Sun } from "lucide-react";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { profile } from "@/content/profile";
import { openPalette, toggleTheme } from "@/lib/client-actions";
import { navSections, sections } from "@/lib/site";
import { useActiveSection } from "@/lib/use-active-section";

export function ThemeToggle() {
  return (
    <button
      type="button"
      className="icon-btn theme-toggle"
      aria-label="Toggle dark theme"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
    >
      <Moon className="when-light" size={18} aria-hidden="true" />
      <Sun className="when-dark" size={18} aria-hidden="true" />
    </button>
  );
}

export function SiteNav() {
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [mod, setMod] = useState("⌘");
  const [hover, setHover] = useState<string | null>(null);
  const links = useRef<HTMLElement>(null);
  const route = sections.find((s) => s.id === active)?.path ?? "/api/jishnu";

  // The indicator glides to the hovered link, or back to the section you are in.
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
            <span className="brand-text">
              <span className="brand-name">{profile.name}</span>
              {/* Which endpoint the page is "on" right now: changes as you scroll. */}
              <span className="nav-route" aria-hidden="true">
                <span className="route-dot" />
                <span className="route-path" key={route}>
                  GET {route}
                </span>
              </span>
            </span>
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
            <span className="nav-social">
              <a className="icon-btn" href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github size={18} aria-hidden="true" />
              </a>
              <a className="icon-btn" href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin size={18} aria-hidden="true" />
              </a>
            </span>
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
            <Link className="btn btn-sm btn-primary nav-cta" href="/#contact">
              Let’s talk <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <button type="button" className="icon-btn nav-menu" onClick={openPalette} aria-label="Search and jump">
              <Search size={20} aria-hidden="true" />
            </button>
          </div>
          <span className="scroll-progress" aria-hidden="true" />
        </div>
      </div>
    </header>
  );
}

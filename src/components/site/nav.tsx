"use client";

import { Download, Menu, Moon, Search, Sun } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { profile } from "@/content/profile";
import { openPalette, toggleTheme } from "@/lib/client-actions";
import { navSections, sections } from "@/lib/site";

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
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mod, setMod] = useState("⌘");

  useEffect(() => {
    if (!/Mac|iPhone|iPad/.test(navigator.platform)) setMod("Ctrl");
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view (home only).
  useEffect(() => {
    if (pathname !== "/") {
      setActive(pathname.startsWith("/work") ? "work" : null);
      return;
    }
    const els = sections.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}`}>
      <div className="nav-inner container">
        <Link href="/" className="brand" aria-label={`jishnuap.in — ${profile.name}, home`}>
          <span className="brand-mark">
            jishnuap<span>.in</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Main">
          {navSections.map((s) => (
            <Link key={s.id} href={`/#${s.id}`} aria-current={active === s.id ? "true" : undefined}>
              {s.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <button type="button" className="palette-btn" onClick={openPalette} aria-label="Open command menu" aria-keyshortcuts="Meta+K Control+K">
            <Search size={16} aria-hidden="true" />
            <span className="palette-btn-text">Search</span>
            <kbd>{mod} K</kbd>
          </button>
          <ThemeToggle />
          <a className="btn btn-sm btn-ghost nav-resume" href={profile.resume.href} download={profile.resume.filename}>
            <Download size={16} aria-hidden="true" />
            Resume
          </a>
          <button type="button" className="icon-btn nav-menu" onClick={openPalette} aria-label="Open menu">
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}

"use client";

import { ArrowUpRight, Github, Linkedin, Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { profile } from "@/content/profile";
import { openPalette } from "@/lib/client-actions";
import { navSections } from "@/lib/site";
import { useActiveSection } from "@/lib/use-active-section";

const links = [{ id: "top", label: "Home" }, ...navSections.map((s) => ({ id: s.id, label: s.label }))];

export function SiteNav() {
  const active = useActiveSection() ?? "top";
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation and on Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`dk-nav${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="dk-nav-inner dk-container">
        <Link href="/" className="dk-brand">
          <span className="dk-brand-mark" aria-hidden="true">
            J<i>.</i>
          </span>
          <span className="dk-brand-text">
            <b>{profile.shortName}</b>
            <small>Fullstack Developer</small>
          </span>
        </Link>

        <nav className="dk-links" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.id}
              href={l.id === "top" ? "/" : `/#${l.id}`}
              aria-current={active === l.id ? "true" : undefined}
              onClick={() => l.id === "top" && pathname === "/" && window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="dk-nav-actions">
          <a className="dk-icon" href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={20} aria-hidden="true" />
          </a>
          <a className="dk-icon" href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={20} aria-hidden="true" />
          </a>
          <button type="button" className="dk-icon dk-search" onClick={openPalette} aria-label="Search and jump" aria-keyshortcuts="Meta+K Control+K">
            <Search size={19} aria-hidden="true" />
          </button>
          <Link className="dk-talk" href="/#contact">
            Let’s Talk <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="dk-icon dk-burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="dk-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id="dk-menu" className="dk-menu" hidden={!open}>
        <nav className="dk-container" aria-label="Menu">
          {links.map((l) => (
            <Link key={l.id} href={l.id === "top" ? "/" : `/#${l.id}`} onClick={() => setOpen(false)} aria-current={active === l.id ? "true" : undefined}>
              {l.label}
            </Link>
          ))}
          <Link href="/#contact" onClick={() => setOpen(false)}>
            Contact
          </Link>
          <div className="dk-menu-foot">
            <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={profile.resume.href} download={profile.resume.filename}>Resume</a>
          </div>
        </nav>
      </div>
      <span className="dk-progress" aria-hidden="true" />
    </header>
  );
}

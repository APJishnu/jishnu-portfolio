"use client";

import { Download, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { profile } from "@/content/profile";
import { navSections } from "@/lib/site";
import { useActiveSection } from "@/lib/use-active-section";

export function SiteNav() {
  const active = useActiveSection();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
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
        <Link href="/" className="dk-brand" onClick={() => pathname === "/" && window.scrollTo({ top: 0, behavior: "smooth" })}>
          <span className="dk-brand-mark" aria-hidden="true">
            J<i>.</i>
          </span>
          <span className="dk-brand-name">{profile.name}</span>
        </Link>

        <nav className="dk-links" aria-label="Main">
          {navSections.map((l) => (
            <Link key={l.id} href={`/#${l.id}`} aria-current={active === l.id ? "true" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>

        <a className="dk-resume" href={profile.resume.href} download={profile.resume.filename}>
          <Download size={16} aria-hidden="true" /> Résumé
        </a>
        <button
          type="button"
          className="dk-burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="dk-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      <div id="dk-menu" className="dk-menu" hidden={!open}>
        <nav className="dk-container" aria-label="Menu">
          {navSections.map((l) => (
            <Link key={l.id} href={`/#${l.id}`} onClick={() => setOpen(false)} aria-current={active === l.id ? "true" : undefined}>
              {l.label}
            </Link>
          ))}
          <div className="dk-menu-foot">
            <a href={profile.links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={profile.resume.href} download={profile.resume.filename}>
              Résumé
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

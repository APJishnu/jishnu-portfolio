"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { prefersReducedMotion } from "@/lib/client-actions";

/**
 * Small, dependency-free progressive enhancements. The page is complete and
 * readable without any of this running.
 *  - [data-reveal]      → adds .is-visible when scrolled into view
 *  - [data-magnetic]    → element leans toward the pointer (fine pointers only)
 *  - [data-link-scope]  → hovering/tapping a [data-link=key] lights up every
 *                         element with the same key inside the scope
 *  - toast events       → one polite status toast
 */
export function Enhancements() {
  const pathname = usePathname();
  const [toastState, setToastState] = useState<{ message: string; status: string; n: number } | null>(null);
  const timer = useRef<number | undefined>(undefined);

  // Drop the first-visit intro flag once it has played, so it never replays on client navigation.
  useEffect(() => {
    const t = window.setTimeout(() => delete document.documentElement.dataset.intro, 3200);
    return () => window.clearTimeout(t);
  }, []);

  // Scroll reveal — re-scan on every route change.
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)"));
    if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // Magnetic buttons.
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || prefersReducedMotion()) return;
    let current: HTMLElement | null = null;
    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-magnetic]");
      if (current && current !== el) {
        current.style.transform = "";
        current = null;
      }
      if (!el) return;
      current = el;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      el.style.transform = `translate(${dx * 6}px, ${dy * 4}px)`;
    };
    const onLeave = () => {
      if (current) current.style.transform = "";
      current = null;
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  // Hero photo card tilts toward the pointer (fine pointers only).
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || prefersReducedMotion()) return;
    const el = document.querySelector<HTMLElement>("[data-tilt]");
    if (!el) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const clamp = (v: number) => Math.max(-0.6, Math.min(0.6, v));
        const x = clamp((e.clientX - r.left) / r.width - 0.5);
        const y = clamp((e.clientY - r.top) / r.height - 0.5);
        el.classList.add("is-tilting");
        el.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
        el.style.setProperty("--mx", x.toFixed(3));
        el.style.setProperty("--my", y.toFixed(3));
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      el.classList.remove("is-tilting");
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
      el.style.setProperty("--mx", "0");
      el.style.setProperty("--my", "0");
    };
    const zone = el.closest<HTMLElement>(".hero") ?? el;
    zone.addEventListener("pointermove", onMove);
    zone.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      zone.removeEventListener("pointermove", onMove);
      zone.removeEventListener("pointerleave", onLeave);
    };
  }, [pathname]);

  // Spotlight: cards marked [data-spotlight] get a soft light that follows the pointer.
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-spotlight]");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--sx", `${Math.round(e.clientX - r.left)}px`);
      el.style.setProperty("--sy", `${Math.round(e.clientY - r.top)}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  // JSON ↔ layout linking.
  useEffect(() => {
    const setLinked = (scope: Element, key: string | null) => {
      scope.querySelectorAll(".is-linked").forEach((n) => n.classList.remove("is-linked"));
      if (key) scope.querySelectorAll(`[data-link="${CSS.escape(key)}"]`).forEach((n) => n.classList.add("is-linked"));
      scope.toggleAttribute("data-linking", !!key);
    };
    const onOver = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const target = e.target as HTMLElement;
      const scope = target.closest("[data-link-scope]");
      if (!scope) return;
      setLinked(scope, target.closest<HTMLElement>("[data-link]")?.dataset.link ?? null);
    };
    const onOut = (e: PointerEvent) => {
      const scope = (e.target as HTMLElement).closest("[data-link-scope]");
      if (scope && !scope.contains(e.relatedTarget as Node)) setLinked(scope, null);
    };
    const onTap = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const scope = target.closest("[data-link-scope]");
      const line = target.closest<HTMLElement>(".json-view [data-link]");
      if (!scope || !line) return;
      const key = line.dataset.link ?? null;
      setLinked(scope, line.classList.contains("is-linked") ? null : key);
    };
    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerout", onOut);
    document.addEventListener("click", onTap);
    return () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      document.removeEventListener("click", onTap);
    };
  }, []);

  // Toasts.
  useEffect(() => {
    const onToast = (e: Event) => {
      const { message, status } = (e as CustomEvent<{ message: string; status: string }>).detail;
      setToastState((prev) => ({ message, status, n: (prev?.n ?? 0) + 1 }));
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setToastState(null), 3200);
    };
    window.addEventListener("toast", onToast);
    return () => window.removeEventListener("toast", onToast);
  }, []);

  return (
    <div className="toast-region" role="status" aria-live="polite">
      {toastState && (
        <div className="toast" key={toastState.n}>
          <span className={`toast-status s-${toastState.status[0]}`}>{toastState.status}</span>
          <span>{toastState.message}</span>
        </div>
      )}
    </div>
  );
}

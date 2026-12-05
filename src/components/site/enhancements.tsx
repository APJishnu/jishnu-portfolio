"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { prefersReducedMotion } from "@/lib/client-actions";

/**
 * Small, dependency-free progressive enhancements. The page is complete and
 * readable without any of this running.
 *  - [data-reveal]      → adds .is-visible when scrolled into view

 *  - [data-link-scope]  → hovering/tapping a [data-link=key] lights up every
 *                         element with the same key inside the scope
 *  - toast events       → one polite status toast
 */
export function Enhancements() {
  const pathname = usePathname();
  const [toastState, setToastState] = useState<{ message: string; status: string; n: number } | null>(null);
  const timer = useRef<number | undefined>(undefined);

  // Drop the load-intro flag once the choreography has played, so it never replays on client navigation.
  useEffect(() => {
    const t = window.setTimeout(() => delete document.documentElement.dataset.intro, 1400);
    return () => window.clearTimeout(t);
  }, []);

  // Finish a pending view transition once the new route has rendered.
  useEffect(() => {
    window.__vtDone?.();
  }, [pathname]);

  // Scroll reveal — re-scan on every route change.
  //  - Anything already on screen (or above it) is never hidden.
  //  - Below the fold, [data-reveal] blocks wait (.reveal-wait) and reveal once,
  //    when their top passes 85% of the viewport; children stagger 60ms (--ri).
  //  - No JS, no IntersectionObserver, or reduced motion: nothing is ever hidden.
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)"));
    const show = (el: HTMLElement) => el.classList.add("is-visible");
    if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
      els.forEach(show);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.remove("reveal-wait");
          el.classList.add("reveal-in");
          show(el);
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -15% 0px", threshold: 0 },
    );
    const limit = window.innerHeight * 0.9;
    for (const el of els) {
      if (el.getBoundingClientRect().top < limit) {
        show(el);
        continue;
      }
      Array.from(el.children).forEach((c, i) => (c as HTMLElement).style.setProperty("--ri", String(i)));
      el.classList.add("reveal-wait");
      io.observe(el);
    }
    return () => io.disconnect();
  }, [pathname]);

  // [data-spy]: the block crossing the middle of the viewport gets .is-active.
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-spy]");
    if (!els.length || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("is-active", e.isIntersecting)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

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

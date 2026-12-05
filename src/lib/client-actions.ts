"use client";

import { profile } from "@/content/profile";

export type Theme = "light" | "dark";

export const currentTheme = (): Theme =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Switch theme. Where View Transitions are supported (and motion is allowed),
 * the new theme spreads as a circle from the control that triggered it.
 */
export function toggleTheme(origin?: { x: number; y: number }) {
  const next: Theme = currentTheme() === "dark" ? "light" : "dark";
  const apply = () => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    window.dispatchEvent(new CustomEvent("themechange", { detail: next }));
  };

  const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
  if (!doc.startViewTransition || prefersReducedMotion()) {
    apply();
    return;
  }
  const x = origin?.x ?? window.innerWidth - 40;
  const y = origin?.y ?? 32;
  const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const transition = doc.startViewTransition(apply);
  transition.ready
    .then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => {});
}

export function toast(message: string, status = "200") {
  window.dispatchEvent(new CustomEvent("toast", { detail: { message, status } }));
}

function legacyCopy(text: string) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand("copy");
  ta.remove();
  return ok;
}

export async function copyEmail() {
  let ok = false;
  try {
    await navigator.clipboard.writeText(profile.email);
    ok = true;
  } catch {
    ok = legacyCopy(profile.email);
  }
  if (ok) {
    toast(`Copied ${profile.email}`, "201");
    haptic(12);
  }
  else toast(`Couldn’t copy — email is ${profile.email}`, "500");
  return ok;
}

export const openPalette = () => window.dispatchEvent(new Event("palette:open"));

/** A tiny tap on devices that support it (Android). No-op elsewhere or with reduced motion. */
export function haptic(ms = 8) {
  try {
    if (!prefersReducedMotion()) navigator.vibrate?.(ms);
  } catch {}
}

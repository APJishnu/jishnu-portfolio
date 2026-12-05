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
/** Switch theme with a short (200ms) colour cross-fade; instant under reduced motion. */
export function toggleTheme() {
  const next: Theme = currentTheme() === "dark" ? "light" : "dark";
  const root = document.documentElement;
  const animate = !prefersReducedMotion();
  if (animate) root.classList.add("theme-anim");
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {}
  window.dispatchEvent(new CustomEvent("themechange", { detail: next }));
  if (animate) window.setTimeout(() => root.classList.remove("theme-anim"), 260);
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
    toast("Email copied", "201");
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

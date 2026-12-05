"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { prefersReducedMotion } from "@/lib/client-actions";

/**
 * Scroll parallax for any [data-parallax="speed"] element.
 * The element moves by (distance of its scene from the viewport centre) × speed:
 * positive speeds lag behind the page (feel far away), negative ones lead it.
 * The scene is the closest [data-scene] ancestor. At rest (scene centred, or
 * the hero at scroll 0) every layer sits exactly where the CSS put it.
 *
 * [data-mouse] scenes also get --mx / --my (−0.5…0.5) from the pointer, which
 * layers use with their own --m depth.
 *
 * Off with reduced motion; nothing depends on it to be readable.
 */
export function Parallax() {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const layers = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]")).map((el) => ({
      el,
      speed: parseFloat(el.dataset.parallax || "0"),
      scene: el.closest<HTMLElement>("[data-scene]") ?? el.parentElement!,
    }));
    if (!layers.length) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      for (const l of layers) {
        const r = l.scene.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        // the hero is "at rest" at scroll 0; everything else when centred in the viewport
        const offset = l.scene.hasAttribute("data-hero") ? -r.top : vh / 2 - (r.top + r.height / 2);
        l.el.style.setProperty("--py", `${(offset * l.speed).toFixed(1)}px`);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // pointer depth inside [data-mouse] scenes (fine pointers only)
    const scenes = window.matchMedia("(hover: hover) and (pointer: fine)").matches
      ? Array.from(document.querySelectorAll<HTMLElement>("[data-mouse]"))
      : [];
    const cleanups = scenes.map((scene) => {
      let f = 0;
      const move = (e: PointerEvent) => {
        cancelAnimationFrame(f);
        f = requestAnimationFrame(() => {
          const r = scene.getBoundingClientRect();
          scene.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
          scene.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
        });
      };
      const leave = () => {
        cancelAnimationFrame(f);
        scene.style.setProperty("--mx", "0");
        scene.style.setProperty("--my", "0");
      };
      scene.addEventListener("pointermove", move);
      scene.addEventListener("pointerleave", leave);
      return () => {
        scene.removeEventListener("pointermove", move);
        scene.removeEventListener("pointerleave", leave);
      };
    });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cleanups.forEach((c) => c());
    };
  }, [pathname]);

  return null;
}

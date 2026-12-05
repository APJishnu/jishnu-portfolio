"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { sections } from "@/lib/site";

/** The home section currently in the middle of the viewport ("work" on case studies). */
export function useActiveSection() {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") {
      setActive(pathname.startsWith("/work") ? "work" : null);
      return;
    }
    const els = sections.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => !!el);
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          setActive(e.target === hero ? null : e.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    if (hero) io.observe(hero);
    return () => io.disconnect();
  }, [pathname]);

  return active;
}
